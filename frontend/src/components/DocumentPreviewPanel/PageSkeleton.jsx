export default function PageSkeleton({ index = 0 }) {
  return (
    <div
      className="dpp-skeleton"
      style={{
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: 10,
        height: 130,
        opacity: index % 2 === 0 ? 0.4 : 1,
      }}
    />
  );
}
