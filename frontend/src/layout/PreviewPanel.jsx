import { ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import DocumentPreviewPane from '../components/DocumentPreviewPane';
import './PreviewPanel.css';

export default function PreviewPanel({ document, references, highlightedPages, collapsed, onToggle }) {
  return (
    <motion.aside
      className={`previewPanel ${collapsed ? 'collapsed' : ''}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: collapsed ? 0 : 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="previewPanelHeader">
        <span className="previewPanelTitle">Document Preview</span>
        <button
          className="previewCollapseBtn"
          onClick={onToggle}
          title="Collapse panel"
        >
          <ChevronRight size={16} />
        </button>
      </div>
      <div className="previewPanelContent">
        <DocumentPreviewPane
          document={document}
          references={references}
          highlightedPages={highlightedPages}
        />
      </div>
    </motion.aside>
  );
}
