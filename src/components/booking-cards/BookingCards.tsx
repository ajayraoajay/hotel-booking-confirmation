import illustrationSun from '../../assets/images/illustration-sun.svg'
import HostCard from './HostCard'
import HoverLabel from './HoverLabel'
import ReceiptCard from './ReceiptCard'

function BookingCards() {
  return (
    <>
      <section className="booking-stage-desktop group relative mx-auto mt-[44px] hidden h-[480px] max-w-[880px] cursor-pointer lg:block">
        <img
          src={illustrationSun}
          alt=""
          aria-hidden="true"
          className="fan-sun pointer-events-none absolute left-[426px] top-[178px] z-50 h-[100px] w-[100px] -translate-x-1/2 opacity-100 transition duration-300"
        />
        <div className="receipt-card-desktop absolute left-11 top-[46px] z-30 w-[415px] transition duration-300">
          <ReceiptCard />
        </div>
        <div className="host-card-desktop absolute right-7 top-[42px] z-40 w-[400px] transition duration-300">
          <HostCard />
        </div>
        <HoverLabel />
      </section>

      <section className="relative mt-[51px] h-[907px] lg:hidden">
        <div className="mx-auto w-[342px] max-w-[calc(100vw-32px)] rotate-[1.5deg]">
          <HostCard />
        </div>
        <div className="mx-auto mt-9 w-[326px] max-w-[calc(100vw-48px)] rotate-[-1.4deg]">
          <ReceiptCard />
        </div>
      </section>
    </>
  )
}

export default BookingCards
