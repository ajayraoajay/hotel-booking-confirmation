import closeIcon from '../../assets/images/icon-close.svg'
import logo from '../../assets/images/logo.svg'
import SidebarContent from './SidebarContent'

function MobileMenu({ onClose }: { onClose: () => void }) {
  return (
    <div
      id="mobile-menu"
      className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-[hsl(40,60%,98%)] px-4 pb-5 pt-[19px] lg:hidden"
    >
      <div className="flex items-center justify-between">
        <img src={logo} alt="Maison Soleil" className="h-[42px] w-[107px]" />
        <button
          type="button"
          className="grid h-8 w-8 place-items-center rounded-[5px] border border-[hsl(36,22%,86%)] bg-[hsl(40,60%,98%)] transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[hsl(15,69%,37%)]"
          onClick={onClose}
        >
          <span className="sr-only">Close menu</span>
          <img src={closeIcon} alt="" aria-hidden="true" className="h-5 w-5" />
        </button>
      </div>

      <div className="mt-[13px] flex min-h-[789px] flex-1 flex-col border-t border-[hsl(36,22%,86%)] pt-4">
        <SidebarContent hideLogo />
      </div>
    </div>
  )
}

export default MobileMenu
