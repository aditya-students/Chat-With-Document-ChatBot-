import os
import uuid
import shutil
from typing import Dict, Any

from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv

from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters.character import CharacterTextSplitter
from langchain_community.vectorstores import FAISS
from langchain_groq import ChatGroq
from langchain_community.embeddings import HuggingFaceEmbeddings
from langchain.memory import ConversationBufferMemory
from langchain.chains import ConversationalRetrievalChain

working_dir = os.path.dirname(os.path.abspath(__file__))
load_dotenv(os.path.join(working_dir, ".env"))

app = FastAPI(title="DocChat API")

# Setup CORS to allow React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:5174", "http://localhost:5175"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

working_dir = os.path.dirname(os.path.abspath(__file__))
temp_upload_dir = os.path.join(working_dir, "temp_uploads")
os.makedirs(temp_upload_dir, exist_ok=True)

# In-memory store for chains and data per document
# Format: { doc_id: { "chain": ConversationalRetrievalChain, "filename": str, "pages": int } }
document_sessions: Dict[str, Any] = {}

class ChatMessage(BaseModel):
    message: str

def load_document(file_path):
    loader = PyPDFLoader(file_path)
    documents = loader.load()
    return documents

def setup_vectorstore(documents):
    embeddings = HuggingFaceEmbeddings()
    text_splitter = CharacterTextSplitter(
        separator="\n",
        chunk_size=1000,
        chunk_overlap=200
    )
    doc_chunks = text_splitter.split_documents(documents)
    vectorstore = FAISS.from_documents(doc_chunks, embeddings)
    return vectorstore

def create_chain(vectorstore):
    llm = ChatGroq(
        model="llama-3.3-70b-versatile",
        temperature=0
    )
    retriever = vectorstore.as_retriever()
    memory = ConversationBufferMemory(
        llm=llm,
        output_key="answer",
        memory_key="chat_history",
        return_messages=True
    )
    chain = ConversationalRetrievalChain.from_llm(
        llm=llm,
        retriever=retriever,
        chain_type="map_reduce", 
        memory=memory,
        return_source_documents=True,
        verbose=True
    )
    return chain

@app.post("/upload")
async def upload_document(file: UploadFile = File(...)):
    if not file.filename.endswith('.pdf'):
        raise HTTPException(status_code=400, detail="Only PDF files are currently supported.")
    
    doc_id = str(uuid.uuid4())
    file_path = os.path.join(temp_upload_dir, f"{doc_id}_{file.filename}")
    
    try:
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
        
        # Process document
        documents = load_document(file_path)
        vectorstore = setup_vectorstore(documents)
        chain = create_chain(vectorstore)
        
        document_sessions[doc_id] = {
            "chain": chain,
            "filename": file.filename,
            "pages": len(documents) # Roughly
        }
        
        return {
            "doc_id": doc_id,
            "filename": file.filename,
            "message": "Document uploaded and processed successfully",
            "pages": len(documents)
        }
    except Exception as e:
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        # Clean up temp file
        if os.path.exists(file_path):
            os.remove(file_path)

@app.post("/chat/{doc_id}")
async def chat_with_document(doc_id: str, chat_message: ChatMessage):
    if doc_id not in document_sessions:
        raise HTTPException(status_code=404, detail="Document session not found. Please upload again.")
    
    chain = document_sessions[doc_id]["chain"]
    
    try:
        response = chain.invoke({"question": chat_message.message})
        
        # Extract sources
        sources = []
        if "source_documents" in response:
            for doc in response["source_documents"]:
                # Try to extract page if available in metadata
                page = doc.metadata.get('page', 1)
                snippet = doc.page_content[:200] + "..." if len(doc.page_content) > 200 else doc.page_content
                sources.append({
                    "page": page,
                    "snippet": snippet
                })
        
        return {
            "answer": response["answer"],
            "sources": sources
        }
    except Exception as e:
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))
