// Visible marker for anything that still needs real content from Jenny.
export default function PlaceholderBadge({ children = 'Placeholder', className = '' }) {
  return <span className={`badge ${className}`.trim()}>{children}</span>
}
