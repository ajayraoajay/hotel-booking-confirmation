function PageHeader() {
  return (
    <div className="lg:flex lg:items-start lg:justify-between">
      <div>
        <p className="font-mono-brand text-[10px] font-medium uppercase leading-none tracking-[0.34em] text-[hsl(33,17%,41%)]">
          Booking <span className="mx-2 tracking-[0.1em]">·</span>
          Confirmed
        </p>
        <h1 className="font-display mt-3 text-[39px] font-normal leading-[1.02] text-[hsl(33,15%,15%)] lg:mt-[14px] lg:text-[43px]">
          Bienvenue,{' '}
          <span className="font-display-italic text-[hsl(15,69%,37%)]">
            Lucia.
          </span>
        </h1>
      </div>

      <div className="mt-[25px] grid grid-cols-2 gap-4 lg:mt-4 lg:flex lg:gap-4">
        <button
          type="button"
          className="h-9 cursor-pointer whitespace-nowrap rounded-full border border-[hsl(36,22%,86%)] bg-[hsl(40,60%,98%)] px-5 text-sm font-bold shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] transition hover:bg-white hover:shadow-[0_8px_18px_rgba(43,38,32,0.08)] hover:outline hover:outline-1 hover:outline-offset-2 hover:outline-[hsl(15,69%,37%)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[hsl(15,69%,37%)]"
        >
          Print receipt
        </button>
        <button
          type="button"
          className="h-9 cursor-pointer whitespace-nowrap rounded-full bg-[hsl(33,15%,15%)] px-5 text-sm font-bold text-white shadow-[0_10px_20px_rgba(43,38,32,0.16)] transition hover:outline hover:outline-1 hover:outline-offset-2 hover:outline-[hsl(15,69%,37%)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[hsl(15,69%,37%)]"
        >
          Add to calendar
        </button>
      </div>
    </div>
  )
}

export default PageHeader
