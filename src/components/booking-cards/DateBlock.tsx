function DateBlock({
  label,
  date,
  detail,
}: {
  label: string
  date: string
  detail: string
}) {
  return (
    <div className="text-center">
      <p className="font-mono-brand text-[10px] uppercase tracking-[0.19em] text-[hsl(33,17%,41%)]">
        {label}
      </p>
      <p className="font-display mt-[6px] text-[31px] leading-none">{date}</p>
      <p className="mt-1 text-[12px] text-[hsl(33,17%,41%)]">{detail}</p>
    </div>
  )
}

export default DateBlock
