interface LogoProps {
  variant?: 'color' | 'white'
  className?: string
  alt?: string
}

export function Logo({
  variant = 'color',
  className = 'h-11 w-auto',
  alt = 'ConTech IOT Solutions',
}: LogoProps) {
  const webp = variant === 'white' ? '/brand/contech-logo-white-800.webp' : '/brand/contech-logo-color-800.webp'
  const png = variant === 'white' ? '/brand/contech-logo-white-800.png' : '/brand/contech-logo-color-800.png'

  return (
    <picture>
      <source srcSet={webp} type="image/webp" />
      <img
        src={png}
        alt={alt}
        width={220}
        height={44}
        className={className}
        decoding="async"
      />
    </picture>
  )
}
