export default function DividerDots() {
  return (
    <div className="divider-dots" aria-hidden="true">
      <div className="dots">
        {Array.from({ length: 9 }).map((_, i) => <span key={i} />)}
      </div>
    </div>
  )
}
