const parts = [
  <circle key="cabeca" cx="80" cy="42" r="12" />,
  <path key="tronco" d="M80 54V92" />,
  <path key="braco-esquerdo" d="M80 64L64 80" />,
  <path key="braco-direito" d="M80 64L96 80" />,
  <path key="perna-esquerda" d="M80 92L66 116" />,
  <path key="perna-direita" d="M80 92L94 116" />,
]

export function Gallows({ errors }: { errors: number }) {
  return (
    <svg
      className="gallows"
      viewBox="0 0 120 140"
      role="img"
      aria-label={`Forca com ${errors} de ${parts.length} partes`}
    >
      <path d="M10 134H70M30 134V10H80V30" />
      {parts.slice(0, errors)}
    </svg>
  )
}