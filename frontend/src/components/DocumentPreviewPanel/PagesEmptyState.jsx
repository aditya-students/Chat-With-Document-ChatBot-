export default function PagesEmptyState() {
  return (
    <div
      style={{
        minHeight: 180,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        border: '1.5px dashed rgba(255,255,255,0.1)',
        borderRadius: 12,
        gap: 10,
        padding: '28px 16px',
        marginBottom: 8,
      }}
    >
      {/* File icon */}
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="rgba(255,255,255,0.2)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
        <polyline points="14 2 14 8 20 8" />
      </svg>

      <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.25)', textAlign: 'center' }}>
        No document uploaded
      </span>
      <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.15)', textAlign: 'center' }}>
        Pages will appear here after upload
      </span>
    </div>
  );
}
