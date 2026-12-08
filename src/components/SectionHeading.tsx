interface SectionHeadingProps {
  eyebrow: string
  title: string
  body?: string
  align?: 'start' | 'center'
  invert?: boolean
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = 'start',
  invert = false,
  className = '',
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'mx-auto text-center items-center' : 'text-start items-start'

  return (
    <div className={`flex max-w-3xl flex-col ${alignment} ${className}`}>
      <span
        className={`mb-4 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] ${
          invert
            ? 'border-white/20 bg-white/10 text-brand-yellow-soft'
            : 'border-brand-line bg-white text-brand-blue'
        }`}
      >
        <span className={`h-1.5 w-1.5 rounded-full ${invert ? 'bg-brand-yellow' : 'bg-brand-sky'}`} />
        {eyebrow}
      </span>
      <h2
        className={`font-display text-3xl font-extrabold leading-[1.1] tracking-[-0.035em] sm:text-4xl lg:text-[2.85rem] ${
          invert ? 'text-white' : 'text-brand-ink'
        }`}
      >
        {title}
      </h2>
      {body ? (
        <p
          className={`mt-4 max-w-2xl text-base leading-7 ${
            invert ? 'text-blue-100/80' : 'text-brand-muted'
          }`}
        >
          {body}
        </p>
      ) : null}
    </div>
  )
}
