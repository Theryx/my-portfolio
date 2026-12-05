export default function Loader({ full = false }: { full?: boolean }) {
  return (
    <div
      className={`vt-loader${full ? ' vt-loader--full' : ''}`}
      role="status"
      aria-label="Loading"
    >
      <div className="vt-loader__frame" aria-hidden="true">
        <span className="vt-loader__bar" />
      </div>
      <span className="vt-loader__label">Loading exhibition</span>
    </div>
  );
}
