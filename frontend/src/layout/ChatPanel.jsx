import { useRef, useEffect } from 'react';
import { FileText, Send, Paperclip, Menu, Sparkles, PanelRightOpen, PanelRightClose } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import ChatBubble from '../components/ChatBubble';
import TypingIndicator from '../components/TypingIndicator';
import ModelSelector from '../components/ModelSelector';
import GlassInput from '../components/GlassInput';
import GlassButton from '../components/GlassButton';
import './ChatPanel.css';

export default function ChatPanel({
  messages,
  activeDocument,
  models,
  selectedModel,
  onSelectModel,
  inputValue,
  onInputChange,
  onSend,
  isTyping,
  onToggleMobile,
  onTogglePreview,
  previewVisible,
  onSuggestionClick,
}) {
  const threadRef = useRef(null);
  const inputRef = useRef(null);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    if (threadRef.current) {
      threadRef.current.scrollTop = threadRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onSend();
    }
  };

  const suggestions = [
    "What are the key findings?",
    "Summarize the main points",
    "Explain the methodology",
    "What data was used?",
  ];

  return (
    <div className="chatPanel">
      {/* Top Bar */}
      <div className="chatTopBar">
        <div className="chatTopBarLeft">
          <GlassButton
            variant="icon"
            size="small"
            className="mobileMenuBtn"
            onClick={onToggleMobile}
          >
            <Menu size={18} />
          </GlassButton>
          {activeDocument ? (
            <>
              <span className="chatDocTitleIcon"><FileText size={18} /></span>
              <span className="chatDocTitle">{activeDocument.name}</span>
            </>
          ) : (
            <span className="chatDocTitle" style={{ color: 'var(--text-muted)' }}>
              Select a document to start chatting
            </span>
          )}
        </div>
        <div className="chatTopBarRight">
          <ModelSelector
            models={models}
            selectedModel={selectedModel}
            onSelect={onSelectModel}
          />
          <GlassButton
            variant="icon"
            size="small"
            onClick={onTogglePreview}
            title={previewVisible ? 'Hide preview' : 'Show preview'}
          >
            {previewVisible ? <PanelRightClose size={16} /> : <PanelRightOpen size={16} />}
          </GlassButton>
        </div>
      </div>

      {/* Chat Thread */}
      <div className="chatThread" ref={threadRef}>
        {!activeDocument ? (
          <motion.div
            className="chatWelcome"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="chatWelcomeIcon">
              <Sparkles size={32} />
            </div>
            <h1 className="chatWelcomeTitle">Welcome to DocChat</h1>
            <p className="chatWelcomeDesc">
              Upload a document and start asking questions. Our AI will analyze the content
              and provide detailed answers with source citations.
            </p>
          </motion.div>
        ) : messages.length === 0 ? (
          <motion.div
            className="chatWelcome"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="chatWelcomeIcon">
              <Sparkles size={32} />
            </div>
            <h1 className="chatWelcomeTitle">Start a Conversation</h1>
            <p className="chatWelcomeDesc">
              Ask anything about <strong>{activeDocument.name}</strong>
            </p>
            <div className="chatWelcomeHints">
              {suggestions.map((s, i) => (
                <motion.button
                  key={i}
                  className="chatWelcomeHint"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.3 + i * 0.08 }}
                  onClick={() => onSuggestionClick(s)}
                >
                  {s}
                </motion.button>
              ))}
            </div>
          </motion.div>
        ) : (
          <>
            {messages.map((msg) => (
              <ChatBubble
                key={msg.id}
                type={msg.type}
                text={msg.text}
                timestamp={msg.timestamp}
                sources={msg.sources}
                isStreaming={msg.isStreaming}
              />
            ))}
            <AnimatePresence>
              {isTyping && <TypingIndicator />}
            </AnimatePresence>
          </>
        )}
      </div>

      {/* Input Bar */}
      <div className="chatInputBar">
        <div className="chatInputRow">
          <GlassInput
            ref={inputRef}
            placeholder={activeDocument ? "Ask a question about this document..." : "Select a document first..."}
            value={inputValue}
            onChange={onInputChange}
            onKeyDown={handleKeyDown}
            leftIcon={<Paperclip size={16} />}
            rightIcon={
              <GlassButton
                variant="icon"
                size="small"
                active={inputValue.trim().length > 0}
                disabled={!inputValue.trim() || !activeDocument}
                onClick={onSend}
                title="Send message"
              >
                <Send size={16} />
              </GlassButton>
            }
          />
        </div>
        <div className="chatInputHint">
          Powered by <span>AI</span> — Responses are generated from document content
        </div>
      </div>
    </div>
  );
}
