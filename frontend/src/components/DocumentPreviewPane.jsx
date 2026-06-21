import { Eye, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';
import './DocumentPreviewPane.css';

export default function DocumentPreviewPane({ document, references = [], highlightedPages = [] }) {
  if (!document) {
    return (
      <div className="previewPaneContainer">
        <div className="previewEmpty">
          <div className="previewEmptyIcon"><Eye size={22} /></div>
          <div className="previewEmptyText">
            Select a document to preview its pages and references
          </div>
        </div>
      </div>
    );
  }

  const pages = Array.from({ length: Math.min(document.pages || 6, 8) }, (_, i) => i + 1);

  return (
    <div className="previewPaneContainer">
      {/* Page thumbnails */}
      <div className="previewSection">
        <span className="previewSectionTitle">Document Pages</span>
        <div className="pageThumbnails">
          {pages.map((page) => (
            <motion.div
              key={page}
              className={`pageThumbnail ${highlightedPages.includes(page) ? 'highlighted' : ''}`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: page * 0.04 }}
            >
              <div className="pageLines">
                <div className="pageLine" />
                <div className="pageLine medium" />
                <div className={`pageLine ${highlightedPages.includes(page) ? 'highlighted' : ''}`} />
                <div className="pageLine short" />
                <div className="pageLine" />
                <div className="pageLine medium" />
                <div className={`pageLine short ${highlightedPages.includes(page) ? 'highlighted' : ''}`} />
                <div className="pageLine" />
              </div>
              <span className="pageNumber">Page {page}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* References */}
      {references.length > 0 && (
        <div className="previewSection">
          <span className="previewSectionTitle">
            <BookOpen size={12} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4 }} />
            References ({references.length})
          </span>
          <div className="referencesList">
            {references.map((ref, idx) => (
              <motion.div
                key={idx}
                className="referenceCard"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 + idx * 0.06 }}
              >
                <div className="referenceCardHeader">
                  <span className="referenceCardPage">Page {ref.page}</span>
                  {ref.title && <span className="referenceCardTitle">{ref.title}</span>}
                </div>
                <div className="referenceCardSnippet">{ref.snippet}</div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
