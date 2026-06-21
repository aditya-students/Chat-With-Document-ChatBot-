import { useState, useRef, useEffect } from 'react';

export default function ReferenceCard({ reference, isActive, onClick, index = 0 }) {
  const [hovered, setHovered] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [isOverflowing, setIsOverflowing] = useState(false);
  const excerptRef = useRef(null);

  // Detect whether the excerpt text overflows 3 lines
  useEffect(() => {
    const el = excerptRef.current;
    if (el) {
      // Allow layout to settle before measuring
      requestAnimationFrame(() => {
        if (excerptRef.current) {
          setIsOverflowing(excerptRef.current.scrollHeight > excerptRef.current.clientHeight + 1);
        }
      });
    }
  }, [reference.excerpt, expanded]);

  const bgColor = isActive
    ? 'rgba(251,191,36,0.04)'
    : hovered
      ? 'rgba(255,255,255,0.08)'
      : 'rgba(255,255,255,0.04)';

  const borderColor = isActive
    ? 'rgba(251,191,36,0.4)'
    : hovered
      ? 'rgba(255,255,255,0.13)'
      : 'rgba(255,255,255,0.07)';

  return (
    <div
      className="dpp-ref-enter"
      onClick={() => onClick(reference.pageNum)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: bgColor,
        border: `1px solid ${borderColor}`,
        borderRadius: 10,
        padding: '11px 12px',
        marginBottom: 8,
        cursor: 'pointer',
        transition: 'background 0.2s, border-color 0.2s',
        animationDelay: `${index * 40}ms`,
      }}
    >
      {/* Top row — badge + relevance bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Page badge */}
        <span
          style={{
            fontSize: 10,
            fontWeight: 600,
            background: 'rgba(99,102,241,0.18)',
            color: '#a5b4fc',
            padding: '2px 9px',
            borderRadius: 20,
          }}
        >
          PAGE {reference.pageNum}
        </span>

        {/* Relevance bar */}
        {reference.relevance != null && (
          <div
            style={{
              width: 44,
              height: 3,
              borderRadius: 2,
              background: 'rgba(255,255,255,0.08)',
            }}
          >
            <div
              style={{
                height: '100%',
                borderRadius: 2,
                background: 'rgba(99,102,241,0.65)',
                width: `${Math.round(reference.relevance * 100)}%`,
                transition: 'width 0.3s ease',
              }}
            />
          </div>
        )}
      </div>

      {/* Excerpt text */}
      <div
        ref={excerptRef}
        className={expanded ? 'dpp-excerpt-expanded' : 'dpp-excerpt-clamped'}
        style={{
          marginTop: 8,
          fontSize: 11.5,
          lineHeight: 1.65,
          color: 'rgba(255,255,255,0.5)',
        }}
      >
        {reference.excerpt}
      </div>

      {/* Show more / show less toggle */}
      {(isOverflowing || expanded) && (
        <div
          role="button"
          tabIndex={0}
          onClick={(e) => {
            e.stopPropagation();
            setExpanded((v) => !v);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.stopPropagation();
              setExpanded((v) => !v);
            }
          }}
          style={{
            marginTop: 4,
            fontSize: 10,
            color: 'rgba(99,102,241,0.75)',
            cursor: 'pointer',
            userSelect: 'none',
          }}
        >
          {expanded ? 'Show less' : 'Show more'}
        </div>
      )}
    </div>
  );
}
