import sunIcon from '../../assets/images/icon-sun.svg'

function HostCard() {
  return (
    <article className="host-card relative h-[398px] overflow-hidden rounded-[18px] bg-[linear-gradient(162deg,hsl(22,72%,56%)_0%,hsl(15,74%,41%)_44%,hsl(15,69%,37%)_100%)] p-8 text-white shadow-[0_30px_50px_rgba(183,65,27,0.25)] lg:h-[400px] lg:p-[30px]">
      <div className="absolute left-[50px] right-[46px] top-[25px] border-t border-dashed border-[hsl(22,72%,68%)]/65" />
      <p className="font-mono-brand relative text-[10px] uppercase tracking-[0.24em] text-white/80">
        Welcome card
      </p>
      <img
        src={sunIcon}
        alt=""
        aria-hidden="true"
        className="absolute right-[31px] top-[48px] h-[49px] w-[49px]"
      />

      <div className="mt-[56px] lg:mt-[60px]">
        <p className="font-display-italic text-[20px] leading-tight text-[hsl(41,100%,93%)]">
          A note from your host,
        </p>
        <p className="font-display-italic mt-2 text-[39px] leading-none text-[hsl(41,100%,93%)]">
          Margaux.
        </p>
      </div>

      <p className="mt-[34px] max-w-[295px] text-[11px] font-medium leading-[1.45] text-white lg:mt-[32px]">
        We're so glad you're coming. The shutters will be open, the lemonade
        cold, and the cat - Poivre - pretending not to notice you.
      </p>

      <div className="absolute bottom-[30px] left-8 lg:left-[34px]">
        <p className="font-mono-brand text-[10px] uppercase tracking-[0.18em] text-white/75">
          Room
        </p>
        <p className="font-display mt-[10px] text-[22px] leading-none text-[hsl(41,100%,93%)]">
          La Garrigue
        </p>
      </div>
    </article>
  )
}

export default HostCard
