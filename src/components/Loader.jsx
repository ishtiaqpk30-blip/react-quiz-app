export default function Loader({ label = 'Loading...' }) {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center py-5 gap-3">
      <div className="loader-ring" />
      <div className="text-muted fw-medium">{label}</div>
    </div>
  )
}
