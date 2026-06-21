# DocChat: Chat With Document 📄🤖

DocChat is a full-stack, AI-powered application that allows users to seamlessly upload and chat with their PDF documents. It leverages advanced Retrieval-Augmented Generation (RAG) to provide highly accurate, contextual answers directly from the uploaded text, complete with source citations and an interactive document preview.

![DocChat UI](frontend/src/assets/hero.png) <!-- Note: Add an actual screenshot here if you have one -->

## 🌟 Key Features

*   **Interactive PDF Preview**: A stunning Apple Vision Pro-inspired glassmorphism UI for previewing documents. As you upload a PDF, pages are rendered progressively as thumbnails.
*   **Intelligent Q&A**: Powered by the highly capable `llama-3.3-70b-versatile` LLM (via Groq), allowing for fast and accurate document analysis.
*   **Precise Source Citations**: When the AI answers a question, it cites the exact pages and excerpts it used. Clicking a citation instantly scrolls the document preview to the relevant page.
*   **Vector Search**: Uses FAISS and HuggingFace Embeddings to split and index document text for rapid semantic retrieval.
*   **Local Backend Processing**: Documents are chunked and embedded on your local backend, maintaining privacy and control over your files before hitting the LLM API.

## 🛠️ Tech Stack

### Frontend
*   **React + Vite**: Fast, modern frontend framework.
*   **Framer Motion**: Smooth, staggered entrance animations and fluid interactions.
*   **pdf.js**: Progressive, client-side rendering of PDF pages into canvas thumbnails.
*   **Lucide React**: Beautiful, consistent iconography.
*   **Vanilla CSS**: Custom-built, theme-consistent Apple Vision Pro glassmorphism aesthetics.

### Backend
*   **FastAPI**: High-performance asynchronous Python web framework.
*   **LangChain**: Framework for developing applications powered by language models.
*   **FAISS**: Facebook AI Similarity Search for highly efficient vector storage and retrieval.
*   **HuggingFace Embeddings**: Local text-to-vector embedding generation.
*   **Groq API**: Lightning-fast inference engine running Llama 3.3.

---

## 🚀 Getting Started

Follow these steps to get the project running locally.

### Prerequisites
*   Node.js (v18+)
*   Python (3.8+)
*   A [Groq API Key](https://console.groq.com/)

### 1. Backend Setup

1.  Navigate to the project root and create a virtual environment:
    ```bash
    python -m venv venv
    ```
2.  Activate the virtual environment:
    *   Windows: `.\venv\Scripts\activate`
    *   Mac/Linux: `source venv/bin/activate`
3.  Install dependencies:
    ```bash
    pip install -r requirements.txt
    ```
4.  Configure your environment variables:
    *   Navigate to the `src` directory and create a `.env` file (or update the existing one).
    *   Add your Groq API key:
        ```env
        GROQ_API_KEY=your_api_key_here
        ```
5.  Start the FastAPI server:
    ```bash
    uvicorn src.main:app --host 0.0.0.0 --port 8000 --reload
    ```
    The backend will run on `http://localhost:8000`.

### 2. Frontend Setup

1.  Open a new terminal window and navigate to the `frontend` directory:
    ```bash
    cd frontend
    ```
2.  Install npm dependencies:
    ```bash
    npm install
    ```
3.  Start the Vite development server:
    ```bash
    npm run dev
    ```
    The frontend will run on `http://localhost:5173`.

---

## 💡 How to Use
1. Open the frontend in your browser (`http://localhost:5173`).
2. Drag and drop a PDF file into the upload zone or click the **Upload Document** button.
3. Wait for the document to process. The backend will embed the text, and the right panel will progressively render page thumbnails.
4. Once processed, type your questions in the chat bar. 
5. View the AI's response, and click on the generated **References** on the right side to jump directly to the source page in the document preview.

## 🤝 Contributing
Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

## 📝 License
This project is open-source and available under the [MIT License](LICENSE).
