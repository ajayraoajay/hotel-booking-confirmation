import { useState } from 'react'

const WIFI_PASSWORD = 'soleil-2026'

function WifiPasswordCard() {
  const [hasCopiedPassword, setHasCopiedPassword] = useState(false)

  const copyPassword = async () => {
    try {
      await navigator.clipboard.writeText(WIFI_PASSWORD)
      setHasCopiedPassword(true)
      window.setTimeout(() => setHasCopiedPassword(false), 1800)
    } catch {
      setHasCopiedPassword(false)
    }
  }

  return (
    <div className="mt-3 overflow-hidden rounded-[7px] bg-[hsl(30,24%,93%)] text-[12px] lg:mt-[14px]">
      <div className="flex items-center justify-between border-b border-white/80 px-[10px] py-[6px]">
        <span className="font-mono-brand text-[10px] uppercase tracking-[0.26em] text-[hsl(33,17%,41%)]">
          Network
        </span>
        <span>Le Soleil · Guest</span>
      </div>
      <div className="flex items-center justify-between px-[10px] py-[6px]">
        <span className="font-mono-brand text-[10px] uppercase tracking-[0.26em] text-[hsl(33,17%,41%)]">
          Password
        </span>
        <span className="flex items-center gap-2">
          {WIFI_PASSWORD}
          <button
            type="button"
            className="font-mono-brand cursor-pointer rounded-full border border-transparent bg-[hsl(30,24%,93%)] px-[7px] py-[2px] text-[9px] uppercase tracking-[0.08em] text-[hsl(33,17%,41%)] transition hover:border-[hsl(15,69%,37%)] hover:text-[hsl(15,69%,37%)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[hsl(15,69%,37%)]"
            onClick={copyPassword}
          >
            Copy
          </button>
        </span>
      </div>
      <span className="sr-only" aria-live="polite">
        {hasCopiedPassword ? 'Password copied' : ''}
      </span>
    </div>
  )
}

export default WifiPasswordCard
