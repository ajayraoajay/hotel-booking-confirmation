import type { CSSProperties, ReactNode } from 'react'

export type InfoCardProps = {
  eyebrow: string
  number: string
  title: string
  subtitle: string
  body?: string
  icon: string
  accent: string
  children?: ReactNode
}

function InfoCard({
  eyebrow,
  number,
  title,
  subtitle,
  body,
  icon,
  accent,
  children,
}: InfoCardProps) {
  const cardStyle = { '--accent-color': accent } as CSSProperties

  return (
    <article
      style={cardStyle}
      className="rounded-[13px] bg-white/80 p-5 shadow-[0_14px_24px_rgba(43,38,32,0.08)] ring-1 ring-[hsl(36,22%,86%)] backdrop-blur lg:min-h-[252px]"
    >
      <div className="flex items-start">
        <div className="grid h-10 w-10 place-items-center rounded-[7px] bg-[var(--accent-color)]">
          <img src={icon} alt="" aria-hidden="true" className="h-6 w-6" />
        </div>
        <p className="font-mono-brand ml-[10px] mt-[10px] text-[12px] font-medium uppercase tracking-[0.26em] text-[var(--accent-color)]">
          {eyebrow}
        </p>
        <p className="font-display ml-auto text-[28px] leading-none text-[var(--accent-color)]">
          {number}
        </p>
      </div>

      <h2 className="font-display mt-[25px] text-[25px] leading-[1.08] lg:mt-[27px]">
        {title}
      </h2>
      <p className="mt-[9px] text-[12px] text-[hsl(33,17%,41%)]">{subtitle}</p>

      {body ? (
        <p className="mt-[14px] text-[13px] leading-[1.42] text-[hsl(33,15%,15%)] lg:mt-[18px] lg:leading-[1.45]">
          {body}
        </p>
      ) : null}
      {children}
    </article>
  )
}

export default InfoCard
