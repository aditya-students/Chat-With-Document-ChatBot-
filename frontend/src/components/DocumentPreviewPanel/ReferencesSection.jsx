import { useState, useRef, useEffect } from 'react';
import ReferenceCard from './ReferenceCard';
import ReferencesEmptyState from './ReferencesEmptyState';

export default function ReferencesSection({ references, activePageNum, onPageClick }) {
  const [isCollapsed, setIsCollapsed] = useState(references.length === 0);
  const [measuredHeight, setMeasuredHeight] = useState(0);
  const contentRef = useRef(null);

  // Auto-open when references arrive
  useEffect(() => {
    if (references.length > 0) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsCollapsed(false);
    }
  }, [references.length]);

  // Measure content height for smooth max-height animation
  useEffect(() => {
    if (contentRef.current) {
      requestAnimationFrame(() => {
        if (contentRef.current) {
          setMeasuredHeight(contentRef.current.scrollHeight);
        }
      });
    }
  }, [references]);

  return (
    <div>
      {/* Separator */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', margin: '4px 0 0' }} />

      {/* ── Collapsible header trigger ── */}
      <div
        onClick={() => setIsCollapsed((v) => !v)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') setIsCollapsed((v) => !v);
        }}
        style={{
          padding: '14px 0 10px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          cursor: 'pointer',
          userSelect: 'none',
        }}
      >
        <span
          style={{
            fontSize: 10,
            fontWeight: 600,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.35)',
          }}
        >
          REFERENCES ({references.length})
        </span>

        {/* Chevron */}
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="rgba(255,255,255,0.3)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{
            transition: 'transform 0.25s ease',
            transform: isCollapsed ? 'rotate(-90deg)' : 'rotate(0deg)',
          }}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>

      {/* ── Collapsible body ── */}
      <div
        style={{
          maxHeight: isCollapsed ? 0 : measuredHeight || 9999,
          overflow: 'hidden',
          transition: 'max-height 0.28s ease',
        }}
      >
        <div ref={contentRef}>
          {references.length === 0 ? (
            <ReferencesEmptyState />
          ) : (
            references.map((ref, i) => (
              <ReferenceCard
                key={`${ref.pageNum}-${i}`}
                reference={ref}
                isActive={activePageNum === ref.pageNum}
                onClick={onPageClick}
                index={i}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}
