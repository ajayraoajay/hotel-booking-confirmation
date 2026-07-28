import logo from '../../assets/images/logo.svg'
import menuIcon from '../../assets/images/icon-menu.svg'

type HeaderProps = {
  isMenuOpen: boolean
  onMenuOpen: () => void
}

function Header({ isMenuOpen, onMenuOpen }: HeaderProps) {
  return (
    <header className="flex h-[74px] items-center justify-between border-b border-[hsl(36,22%,86%)] px-4 lg:hidden">
      <img src={logo} alt="Maison Soleil" className="h-[42px] w-[107px]" />
      <button
        type="button"
        className="grid h-8 w-8 place-items-center rounded-[5px] border border-[hsl(36,22%,86%)] bg-[hsl(40,60%,98%)] transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[hsl(15,69%,37%)]"
        aria-expanded={isMenuOpen}
        aria-controls="mobile-menu"
        onClick={onMenuOpen}
      >
        <span className="sr-only">Open menu</span>
        <img src={menuIcon} alt="" aria-hidden="true" className="h-5 w-5" />
      </button>
    </header>
  )
}

export default Header