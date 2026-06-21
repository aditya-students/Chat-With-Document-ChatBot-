import { useState } from 'react';
import { FileText } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import './SourceChip.css';

export default function SourceChip({ page, snippet }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className={`sourceChip ${expanded ? 'expanded' : ''}`}
      onClick={() => setExpanded(!expanded)}
      onMouseLeave={() => setExpanded(false)}
    >
      <span className="chipIcon"><FileText size={11} /></span>
      <span>Source: Page {page}</span>

      <AnimatePresence>
        {expanded && snippet && (
          <motion.div
            className="chipTooltip"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.15 }}
          >
            <div className="chipTooltipLabel">Page {page} excerpt</div>
            <div>{snippet}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
