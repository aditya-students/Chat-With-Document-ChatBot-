import PageThumbnailCard from './PageThumbnailCard';
import PageSkeleton from './PageSkeleton';
import PagesEmptyState from './PagesEmptyState';
import PagesErrorState from './PagesErrorState';

export default function DocumentPagesSection({
  file,
  pages,
  isRendering,
  totalPages,
  error,
  activePageNum,
  onPageClick,
  thumbnailRefs,
  retryPage,
}) {
  const showEmpty = !file;
  const showError = !showEmpty && error;
  const showInitialSkeleton = !showEmpty && !showError && isRendering && pages.length === 0;
  const showGrid = !showEmpty && !showError && !showInitialSkeleton;

  // Number of remaining skeleton placeholders during progressive loading
  const remainingSkeletons =
    isRendering && pages.length > 0 ? Math.max(0, totalPages - pages.length) : 0;

  const displayPageCount = totalPages || pages.length;

  return (
    <div>
      {/* ── Sticky section header ── */}
      <div
        style={{
          position: 'sticky',
          top: 0,
          padding: '14px 0 10px',
          background: 'rgba(10,10,20,0.8)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          zIndex: 1,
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
          DOCUMENT PAGES
        </span>

        {displayPageCount > 0 && (
          <span
            style={{
              fontSize: 10,
              color: 'rgba(255,255,255,0.4)',
              background: 'rgba(255,255,255,0.07)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 20,
              padding: '2px 9px',
            }}
          >
            {displayPageCount} pages
          </span>
        )}
      </div>

      {/* ── Content states ── */}
      {showEmpty && <PagesEmptyState />}
      {showError && <PagesErrorState error={error} />}

      {showInitialSkeleton && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 10,
            paddingBottom: 6,
          }}
        >
          {Array.from({ length: 6 }).map((_, i) => (
            <PageSkeleton key={i} index={i} />
          ))}
        </div>
      )}

      {showGrid && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 10,
            paddingBottom: 6,
          }}
        >
          {pages.map((page, i) => (
            <PageThumbnailCard
              key={page.pageNum}
              page={page}
              isActive={activePageNum === page.pageNum}
              onClick={onPageClick}
              thumbnailRef={(el) => {
                thumbnailRefs.current[page.pageNum] = el;
              }}
              index={i}
              onRetry={retryPage}
            />
          ))}
          {/* Remaining skeleton placeholders during progressive load */}
          {Array.from({ length: remainingSkeletons }).map((_, i) => (
            <PageSkeleton key={`skel-${i}`} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
