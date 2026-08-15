export function MediaFrame({
  label = 'Mídia reservada para conteúdo aprovado',
}: {
  label?: string
}) {
  return (
    <div className="media-frame" role="img" aria-label={label}>
      <span>{label}</span>
    </div>
  )
}
