export function LoadingPanel({ label }: { label: string }) {
  return <div className="loading-panel" role="status" aria-label={label}>
    <span aria-hidden="true" /><span aria-hidden="true" /><span aria-hidden="true" />
  </div>;
}
