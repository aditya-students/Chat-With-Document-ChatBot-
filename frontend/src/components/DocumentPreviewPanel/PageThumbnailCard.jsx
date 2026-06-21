import { useState, useEffect, useRef } from 'react';

export default function PageThumbnailCard({
  page,
  isActive,
  onClick,
  thumbnailRef,
  index = 0,
  onRetry,
}) {
  const [hovered, setHovered] = useState(false);
  const [shouldPulse, setShouldPulse] = useState(false);
  const wasActiveRef = useRef(false);

  // Detect transition to active → play pulse once
  useEffect(() => {
    if (isActive && !wasActiveRef.current) {
      setShouldPulse(true);
      const timer = setTimeout(() => setShouldPulse(false), 460);
      return () => clearTimeout(timer);
    }
    wasActiveRef.current = isActive;
  }, [isActive]);

  // ── Single-page error state ──
  if (page.error) {
    return (
      <div
        ref={thumbnailRef}
        className="dpp-page-enter"
        style={{
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(239,68,68,0.2)',
          borderRadius: 10,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: 130,
          gap: 6,
          animationDelay: `${index * 55}ms`,
        }}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="rgba(239,68,68,0.5)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
        <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)' }}>
          Page {page.pageNum} failed
        </span>
        {onRetry && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onRetry(page.pageNum);
            }}
            style={{
              background: 'none',
              border: 'none',
              fontSize: 10,
              color: 'rgba(99,102,241,0.75)',
              cursor: 'pointer',
              padding: '2px 6px',
            }}
          >
            Retry
          </button>
        )}
      </div>
    );
  }

  // ── State-driven styles ──
  const borderColor = isActive
    ? 'rgba(251,191,36,0.65)'
    : hovered
      ? 'rgba(255,255,255,0.18)'
      : 'rgba(255,255,255,0.08)';

  const boxShadow = isActive
    ? '0 0 0 1px rgba(251,191,36,0.15), 0 4px 20px rgba(251,191,36,0.12)'
    : hovered
      ? '0 4px 16px rgba(0,0,0,0.35)'
      : 'none';

  const labelColor = isActive
    ? 'rgba(251,191,36,0.75)'
    : 'rgba(255,255,255,0.3)';

  return (
    <div
      ref={thumbnailRef}
      className={`dpp-page-enter${shouldPulse ? ' dpp-page-pulse' : ''}`}
      onClick={() => onClick(page.pageNum)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: 'rgba(255,255,255,0.04)',
        border: `1px solid ${borderColor}`,
        borderRadius: 10,
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'transform 0.2s ease, border-color 0.2s, box-shadow 0.2s',
        transform: hovered && !isActive ? 'scale(1.025)' : 'scale(1)',
        boxShadow,
        animationDelay: `${index * 55}ms`,
      }}
    >
      {/* Page image */}
      <img
        src={page.dataUrl}
        alt={`Page ${page.pageNum}`}
        style={{
          width: '100%',
          display: 'block',
          background: 'rgba(255,255,255,0.03)',
          minHeight: 100,
          objectFit: 'cover',
        }}
      />

      {/* Label bar */}
      <div
        style={{
          padding: '5px 8px',
          borderTop: '1px solid rgba(255,255,255,0.06)',
          fontSize: 10,
          color: labelColor,
          textAlign: 'center',
          transition: 'color 0.2s',
        }}
      >
        Page {page.pageNum}
      </div>
    </div>
  );
}
