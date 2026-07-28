import weatherIcon from '../assets/images/icon-weather.svg'

function WeatherCard() {
  return (
    <section className="relative h-[102px] overflow-hidden rounded-xl bg-[hsl(45,100%,74%)] p-4 shadow-[0_14px_22px_rgba(183,65,27,0.12)]">
      <img
        src={weatherIcon}
        alt=""
        aria-hidden="true"
        className="absolute -right-[12px] -top-[20px] h-20 w-20"
      />
      <p className="font-mono-brand relative text-[9px] font-medium uppercase tracking-[0.21em] text-[hsl(33,17%,41%)]">
        Today in Cassis
      </p>
      <p className="font-display relative mt-2 text-[31px] leading-none">
        27°
      </p>
      <p className="relative mt-2 text-xs text-[hsl(33,15%,15%)]">
        Sunny · light breeze
      </p>
    </section>
  )
}

export default WeatherCard
