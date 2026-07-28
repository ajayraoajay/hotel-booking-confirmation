import logo from '../../assets/images/logo.svg'
import { navigationItems } from '../../data/navigation'
import WeatherCard from '../WeatherCard'

function SidebarContent({ hideLogo = false }: { hideLogo?: boolean }) {
  return (
    <>
      {hideLogo ? null : (
        <>
          <img src={logo} alt="Maison Soleil" className="h-[42px] w-[107px]" />
          <div className="mt-[14px] border-t border-[hsl(36,22%,86%)]" />
        </>
      )}

      <nav aria-label="Guest navigation" className={hideLogo ? '' : 'mt-4'}>
        <ul className="space-y-2">
          {navigationItems.map((item) => (
            <li key={item.label}>
              <a
                href={`#${item.label.toLowerCase().replaceAll(' ', '-')}`}
                aria-current={item.active ? 'page' : undefined}
                className={`group flex h-10 items-center gap-3 rounded-[7px] px-3 text-sm font-semibold text-[hsl(33,15%,15%)] transition hover:bg-white hover:shadow-[0_1px_8px_rgba(43,38,32,0.04)] hover:outline hover:outline-1 hover:outline-offset-0 hover:outline-[hsl(15,69%,37%)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[hsl(15,69%,37%)] ${
                  item.active
                    ? 'bg-white shadow-[0_1px_8px_rgba(43,38,32,0.04)]'
                    : ''
                }`}
              >
                <img
                  src={item.icon}
                  alt=""
                  aria-hidden="true"
                  className="h-5 w-5 opacity-80 transition group-hover:opacity-100"
                />
                <span>{item.label}</span>
                {item.badge ? (
                  <span className="ml-auto grid h-4 min-w-4 place-items-center rounded-full bg-[hsl(15,69%,37%)] px-1 text-[10px] font-bold leading-none text-white">
                    {item.badge}
                  </span>
                ) : null}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-auto">
        <WeatherCard />
        <footer className="mt-5 border-t border-dashed border-[hsl(36,22%,86%)] pt-4">
          <p className="font-mono-brand text-[10px] uppercase leading-[1.55] tracking-[0.18em] text-[hsl(33,17%,41%)]">
            Est. 1987
          </p>
          <p className="font-mono-brand mt-4 text-[10px] uppercase leading-[1.45] tracking-[0.16em] text-[hsl(33,17%,41%)]">
            Maison Soleil · 12 Rue des Oliviers · Cassis
          </p>
          <p className="font-mono-brand mt-3 text-[10px] uppercase tracking-[0.14em] text-[hsl(33,17%,41%)]">
            © 2026 Maison Soleil
          </p>
        </footer>
      </div>
    </>
  )
}

export default SidebarContent
