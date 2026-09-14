interface Logo {
  name: string
  src: string
  wide?: boolean
  invert?: boolean
}

interface LogoMarqueeProps {
  logos: Logo[]
}

export default function LogoMarquee({ logos }: LogoMarqueeProps) {
  if (logos.length === 0) return null

  const track = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex w-max items-center gap-14 pr-14">
      {logos.map((logo) => (
        <li key={logo.name} className="flex h-14 shrink-0 items-center sm:h-16">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logo.src}
            alt={hidden ? '' : `${logo.name} logo`}
            className={`${logo.wide ? 'h-8 w-auto max-w-[180px] sm:h-9' : 'h-12 w-auto max-w-[160px] sm:h-14'} object-contain opacity-60 transition duration-300 hover:opacity-100 ${
              logo.invert ? 'brightness-0 invert' : ''
            }`}
          />
        </li>
      ))}
    </ul>
  )

  return (
    <div className="group/marquee relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] py-2">
      <div className="animate-marquee flex group-hover/marquee:[animation-play-state:paused]">
        {track(false)}
        {track(true)}
      </div>
    </div>
  )
}
