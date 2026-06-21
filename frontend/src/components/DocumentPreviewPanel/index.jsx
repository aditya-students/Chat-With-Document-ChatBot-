import { useRef, useState } from 'react';
import DocumentPagesSection from './DocumentPagesSection';
import ReferencesSection from './ReferencesSection';
import { usePdfRenderer } from './hooks/usePdfRenderer';
import './DocumentPreviewPanel.css';

/**
 * Right-side document preview panel.
 *
 * Props:
 *   file              — File | null  (the uploaded PDF File object)
 *   references        — Array<{ pageNum, excerpt, relevance? }>
 *   activePageNum     — number | null
 *   onPageClick       — (pageNum) => void
 *   isOpen            — boolean
 *   onClose           — () => void
 */
export default function DocumentPreviewPanel({
  file = null,
  references = [],
  activePageNum = null,
  onPageClick = () => {},
  isOpen = false,
  onClose = () => {},
}) {
  const thumbnailRefs = useRef({});
  const { pages, isRendering, totalPages, error, retryPage } = usePdfRenderer(file);

  /** Scroll a thumbnail into view (called when a reference card is clicked) */
  const scrollToThumbnail = (pageNum) => {
    thumbnailRefs.current[pageNum]?.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
    });
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        right: 0,
        width: 320,
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        zIndex: 40,
        background: 'rgba(10, 10, 20, 0.65)',
        backdropFilter: 'blur(28px) saturate(160%)',
        WebkitBackdropFilter: 'blur(28px) saturate(160%)',
        borderLeft: '1px solid rgba(255,255,255,0.08)',
        transition: 'transform 0.3s ease',
        transform: isOpen ? 'translateX(0)' : 'translateX(320px)',
      }}
    >
      {/* ═══ Header Bar (non-scrollable) ═══ */}
      <div
        style={{
          padding: '14px 16px 12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          flexShrink: 0,
        }}
      >
        <span
          style={{
            fontSize: 10,
            fontWeight: 600,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.35)',
          }}
        >
          DOCUMENT PREVIEW
        </span>

        <CloseButton onClick={onClose} />
      </div>

      {/* ═══ Scrollable Body ═══ */}
      <div
        className="dpp-scroll-body"
        style={{
          flex: 1,
          overflowY: 'auto',
          overflowX: 'hidden',
          padding: '0 12px 32px',
        }}
      >
        {/* Section 1 — Document Pages */}
        <DocumentPagesSection
          file={file}
          pages={pages}
          isRendering={isRendering}
          totalPages={totalPages}
          error={error}
          activePageNum={activePageNum}
          onPageClick={onPageClick}
          thumbnailRefs={thumbnailRefs}
          retryPage={retryPage}
        />

        {/* Section 2 — References */}
        <ReferencesSection
          references={references}
          activePageNum={activePageNum}
          onPageClick={(pageNum) => {
            onPageClick(pageNum);
            scrollToThumbnail(pageNum);
          }}
        />
      </div>
    </div>
  );
}

/* ─── Close Button (private) ─── */
function CloseButton({ onClick }) {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label="Close preview panel"
      style={{
        width: 26,
        height: 26,
        borderRadius: '50%',
        background: hovered ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.06)',
        border: '1px solid rgba(255,255,255,0.1)',
        color: 'rgba(255,255,255,0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        transition: 'background 0.2s',
        fontSize: 12,
        padding: 0,
        lineHeight: 1,
      }}
    >
      ✕
    </button>
  );
}
