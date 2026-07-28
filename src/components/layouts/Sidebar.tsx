import SidebarContent from './SidebarContent'

function Sidebar({ className = '' }: { className?: string }) {
  return (
    <aside
      className={`${className} fixed inset-y-0 left-0 z-30 w-[260px] flex-col border-r border-[hsl(36,22%,86%)] bg-[hsl(40,60%,98%)] px-4 pb-5 pt-[22px]`}
    >
      <SidebarContent />
    </aside>
  )
}

export default Sidebar
