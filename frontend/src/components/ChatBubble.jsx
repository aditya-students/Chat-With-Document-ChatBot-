import { motion } from 'framer-motion';
import { User, Sparkles } from 'lucide-react';
import SourceChip from './SourceChip';
import './ChatBubble.css';

export default function ChatBubble({ type, text, timestamp, sources = [], isStreaming = false }) {
  // Simple markdown-like formatting
  const formatText = (raw) => {
    if (!raw) return '';
    return raw
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/`(.*?)`/g, '<code>$1</code>')
      .replace(/\n/g, '<br/>');
  };

  const variants = {
    user: {
      initial: { opacity: 0, x: 30, y: 10 },
      animate: { opacity: 1, x: 0, y: 0 },
    },
    ai: {
      initial: { opacity: 0, x: -20, y: 10 },
      animate: { opacity: 1, x: 0, y: 0 },
    },
  };

  return (
    <motion.div
      className={`chatBubbleRow ${type}`}
      initial={variants[type].initial}
      animate={variants[type].animate}
      transition={{
        type: 'spring',
        stiffness: 260,
        damping: 25,
        duration: 0.4,
      }}
    >
      <div className={`bubbleAvatar ${type}`}>
        {type === 'user' ? <User size={16} /> : <Sparkles size={16} />}
      </div>
      <div className="bubbleContent">
        <div className={`bubble ${type}`}>
          <span
            className="bubbleText"
            dangerouslySetInnerHTML={{ __html: formatText(text) }}
          />
          {isStreaming && <span className="streamCursor" />}
        </div>
        {timestamp && <span className="bubbleTimestamp">{timestamp}</span>}
        {sources.length > 0 && (
          <div className="sourceCitations">
            {sources.map((src, idx) => (
              <SourceChip key={idx} page={src.page} snippet={src.snippet} />
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
