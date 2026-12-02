export function AmbientBackground(): React.JSX.Element {
  return (
    <div className="ambient-background" aria-hidden="true">
      <div className="ambient-blob ambient-blob--one" />
      <div className="ambient-blob ambient-blob--two" />
      <div className="ambient-blob ambient-blob--three" />
      <div className="ambient-noise" />
    </div>
  )
}
