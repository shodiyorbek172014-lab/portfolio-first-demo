export default function Loading() {
  const rootStyle: React.CSSProperties = {
    minHeight: '60vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '12px',
    padding: '2rem',
    background: 'transparent',
    color: 'var(--text, #0b1220)'
  }

  const spinnerStyle: React.CSSProperties = {
    width: 56,
    height: 56,
    borderRadius: '50%',
    border: '6px solid rgba(6,182,212,0.15)',
    borderTopColor: 'rgba(6,182,212,0.95)',
    animation: 'loading-spin 1.6s linear infinite'
  }

  const textStyle: React.CSSProperties = {
    fontWeight: 600,
    fontSize: '1.05rem'
  }

  return (
    <div style={rootStyle} role="status" aria-live="polite">
      <div style={spinnerStyle} aria-hidden="true" />
      <div style={textStyle}>Yuklanmoqda…</div>
      <style>{`@keyframes loading-spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}
