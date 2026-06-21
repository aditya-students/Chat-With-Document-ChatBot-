import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import './TypingIndicator.css';

export default function TypingIndicator() {
  return (
    <motion.div
      className="typingBubble"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2 }}
    >
      <div className="typingAvatar">
        <Sparkles size={16} />
      </div>
      <div className="typingDots">
        <span className="typingDot" />
        <span className="typingDot" />
        <span className="typingDot" />
      </div>
    </motion.div>
  );
}
