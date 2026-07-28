import sparkleIcon from '../../assets/images/icon-sparkle.svg'

function HoverLabel() {
  return (
    <div className="absolute bottom-[7px] left-1/2 flex -translate-x-1/2 items-center gap-2">
      <img src={sparkleIcon} alt="" aria-hidden="true" className="h-2 w-2" />
      <span className="font-mono-brand text-[9px] font-medium uppercase tracking-[0.28em] text-[hsl(15,69%,37%)]">
        Hover to fan
      </span>
      <img src={sparkleIcon} alt="" aria-hidden="true" className="h-2 w-2" />
    </div>
  )
}

export default HoverLabel
