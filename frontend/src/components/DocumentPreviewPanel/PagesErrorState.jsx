export default function PagesErrorState({ error }) {
  const isNotPdf = error === 'NOT_PDF';

  return (
    <div
      style={{
        minHeight: 180,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        padding: '28px 16px',
        marginBottom: 8,
      }}
    >
      {isNotPdf ? (
        <>
          {/* Generic file icon */}
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="rgba(255,255,255,0.3)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
            <polyline points="14 2 14 8 20 8" />
          </svg>
          <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.25)', textAlign: 'center' }}>
            Preview unavailable
          </span>
          <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.2)', textAlign: 'center' }}>
            Only PDF files can be previewed
          </span>
        </>
      ) : (
        <>
          {/* Alert circle icon */}
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="rgba(239,68,68,0.6)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <span style={{ fontSize: 12, color: 'rgba(239,68,68,0.6)', textAlign: 'center' }}>
            Could not load PDF
          </span>
          <span
            style={{
              fontSize: 11,
              color: 'rgba(255,255,255,0.25)',
              textAlign: 'center',
              maxWidth: 220,
              wordBreak: 'break-word',
            }}
          >
            {error}
          </span>
        </>
      )}
    </div>
  );
}
