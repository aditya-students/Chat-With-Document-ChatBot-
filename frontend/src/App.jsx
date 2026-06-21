import { useState, useCallback } from 'react';
import Sidebar from './layout/Sidebar';
import ChatPanel from './layout/ChatPanel';
import DocumentPreviewPanel from './components/DocumentPreviewPanel';
import UploadDropZone from './components/UploadDropZone';
import './App.css';

// Using the same mock models for UI since we haven't built dynamic model selection into backend yet
const AVAILABLE_MODELS = [
  { id: 'llama-3.3-70b-versatile', name: 'Llama 3.3 70B', provider: 'Groq' },
];

export default function App() {
  // ── State ──
  const [documents, setDocuments] = useState([]);
  const [activeDocId, setActiveDocId] = useState(null);
  const [conversations, setConversations] = useState({});
  const [references, setReferences] = useState({});
  const [selectedModel, setSelectedModel] = useState('llama-3.3-70b-versatile');
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [previewCollapsed, setPreviewCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activePageNum, setActivePageNum] = useState(null);
  const [uploadedFiles, setUploadedFiles] = useState({});  // docId → File

  // ── Derived state ──
  const activeDocument = documents.find((d) => d.id === activeDocId) || null;
  const currentMessages = activeDocId ? (conversations[activeDocId] || []) : [];
  const currentReferences = activeDocId ? (references[activeDocId] || []) : [];

  // Map references to the format expected by DocumentPreviewPanel
  const mappedReferences = currentReferences.map((r) => ({
    pageNum: r.page,
    excerpt: r.snippet,
  }));

  // The File object for the active document (used by the PDF renderer)
  const activeFile = activeDocId ? (uploadedFiles[activeDocId] || null) : null;

  // ── Handlers ──
  const handleSelectDoc = useCallback((docId) => {
    setActiveDocId(docId);
    setMobileMenuOpen(false);
  }, []);

  const handleUpload = useCallback(async (files) => {
    if (files.length === 0) return;
    const file = files[0]; // Just handling one file at a time for now
    
    if (!file.name.toLowerCase().endsWith('.pdf')) {
      alert('Only PDF files are supported.');
      return;
    }

    // Create optimistic UI
    const tempId = `temp-${Date.now()}`;
    const newDoc = {
      id: tempId,
      name: file.name,
      size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
      pages: 0,
      uploadTime: 'Uploading...',
      status: 'uploading',
    };
    
    setDocuments((prev) => [newDoc, ...prev]);
    setActiveDocId(tempId);
    setActivePageNum(null);

    try {
      const formData = new FormData();
      formData.append('file', file);
      
      const response = await fetch('http://localhost:8000/upload', {
        method: 'POST',
        body: formData,
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.detail || `Upload failed with status ${response.status}`);
      }
      
      const data = await response.json();
      
      // Update with real data
      setDocuments((prev) => prev.map(d => 
        d.id === tempId ? {
          ...d,
          id: data.doc_id,
          pages: data.pages,
          uploadTime: 'Just now',
          status: 'ready'
        } : d
      ));
      setActiveDocId(data.doc_id);
      // Store the File object so the preview panel can render thumbnails
      setUploadedFiles((prev) => ({ ...prev, [data.doc_id]: file }));
      
      // Welcome message
      setConversations((prev) => ({
        ...prev,
        [data.doc_id]: [{
          id: `msg-${Date.now()}`,
          type: 'ai',
          text: `I've successfully processed **${file.name}** (${data.pages} pages found). I'm ready to answer your questions about it.`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          sources: [],
        }],
      }));
    } catch (error) {
      console.error("Upload error:", error);
      // Remove failed document
      setDocuments((prev) => prev.filter(d => d.id !== tempId));
      setActiveDocId(null);
      alert(`Failed to upload: ${error.message}\n\nMake sure the backend server is running on http://localhost:8000`);
    }
  }, []);

  const handleSend = useCallback(async (messageText = inputValue) => {
    const textToSend = messageText.trim();
    if (!textToSend || !activeDocId) return;

    const userMsg = {
      id: `msg-${Date.now()}`,
      type: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setConversations((prev) => ({
      ...prev,
      [activeDocId]: [...(prev[activeDocId] || []), userMsg],
    }));
    setInputValue('');
    setIsTyping(true);

    try {
      const response = await fetch(`http://localhost:8000/chat/${activeDocId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: textToSend }),
      });
      
      if (!response.ok) throw new Error('Chat failed');
      
      const data = await response.json();
      
      const aiMsg = {
        id: `msg-${Date.now()}-ai`,
        type: 'ai',
        text: data.answer,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        sources: data.sources || [],
      };

      setConversations((prev) => ({
        ...prev,
        [activeDocId]: [...(prev[activeDocId] || []), aiMsg],
      }));
      
      // Update references panel with accumulated sources for this document
      if (data.sources && data.sources.length > 0) {
        setReferences(prev => {
          const docRefs = prev[activeDocId] || [];
          const newRefs = data.sources.filter(s => !docRefs.some(dr => dr.snippet === s.snippet));
          return {
            ...prev,
            [activeDocId]: [...docRefs, ...newRefs]
          };
        });
      }
      
    } catch (error) {
      console.error("Chat error:", error);
      const errorMsg = {
        id: `msg-${Date.now()}-err`,
        type: 'ai',
        text: "Sorry, I encountered an error communicating with the backend. Please ensure the FastAPI server is running.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        sources: [],
      };
      setConversations((prev) => ({
        ...prev,
        [activeDocId]: [...(prev[activeDocId] || []), errorMsg],
      }));
    } finally {
      setIsTyping(false);
    }
  }, [inputValue, activeDocId]);

  const handleSuggestionClick = useCallback((suggestion) => {
    setInputValue(suggestion);
    setTimeout(() => {
      handleSend(suggestion);
    }, 300);
  }, [handleSend]);

  return (
    <div className="app">
      {/* Global drop zone overlay */}
      <UploadDropZone onDrop={handleUpload} compact />

      {/* Left Sidebar */}
      <Sidebar
        documents={documents}
        activeDocId={activeDocId}
        onSelectDoc={handleSelectDoc}
        onUpload={handleUpload}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      {/* Center Chat Panel */}
      <ChatPanel
        messages={currentMessages}
        activeDocument={activeDocument}
        models={AVAILABLE_MODELS}
        selectedModel={selectedModel}
        onSelectModel={setSelectedModel}
        inputValue={inputValue}
        onInputChange={(e) => setInputValue(e.target.value)}
        onSend={() => handleSend(inputValue)}
        isTyping={isTyping}
        onToggleMobile={() => setMobileMenuOpen(true)}
        onTogglePreview={() => setPreviewCollapsed(!previewCollapsed)}
        previewVisible={!previewCollapsed}
        onSuggestionClick={handleSuggestionClick}
      />

      {/* Right Preview Panel */}
      <DocumentPreviewPanel
        file={activeFile}
        references={mappedReferences}
        activePageNum={activePageNum}
        onPageClick={setActivePageNum}
        isOpen={!previewCollapsed}
        onClose={() => setPreviewCollapsed(true)}
      />
    </div>
  );
}

