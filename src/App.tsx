import { useState } from 'react'

import breakfastIcon from './assets/images/icon-breakfast.svg'
import keyIcon from './assets/images/icon-key.svg'
import wifiIcon from './assets/images/icon-wifi.svg'
import BookingCards from './components/booking-cards/BookingCards'
import Header from './components/layouts/Header'
import MobileMenu from './components/layouts/MobileMenu'
import Sidebar from './components/layouts/Sidebar'
import InfoCard from './components/InfoCard'
import PageHeader from './components/PageHeader'
import WifiPasswordCard from './components/WifiPasswordCard'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[hsl(40,60%,98%)] text-[hsl(33,15%,15%)] antialiased">
      <Sidebar className="hidden lg:flex" />

      <Header isMenuOpen={isMenuOpen} onMenuOpen={() => setIsMenuOpen(true)} />

      {isMenuOpen ? <MobileMenu onClose={() => setIsMenuOpen(false)} /> : null}

      <main className="min-h-0 px-4 pb-10 pt-6 lg:ml-[260px] lg:min-h-screen lg:px-10 lg:pb-[60px] lg:pt-[34px]">
        <div className="mx-auto max-w-[1100px]">
          <PageHeader />

          <BookingCards />

          <section className="grid gap-5 lg:mt-[36px] lg:grid-cols-3 lg:gap-6">
            <InfoCard
              eyebrow="Arrival"
              number="01"
              title="Check-in from 15:00"
              subtitle="Sat, 25 April"
              icon={keyIcon}
              accent="hsl(15, 74%, 41%)"
              body="Ring the brass bell by the blue door. If we're at the market, the key is in the terracotta pot by the olive tree."
            />

            <InfoCard
              eyebrow="Wifi"
              number="02"
              title="Le Soleil · Guest"
              subtitle="Password below"
              icon={wifiIcon}
              accent="hsl(230, 49%, 56%)"
            >
              <WifiPasswordCard />
            </InfoCard>

            <InfoCard
              eyebrow="Breakfast"
              number="03"
              title="Served 8 - 10:30"
              subtitle="On the terrace"
              icon={breakfastIcon}
              accent="hsl(340, 48%, 52%)"
              body="Fresh figs, Marseille honey, pain au levain, and espresso. Gluten-free option? Leave a note the night before."
            />
          </section>
        </div>
      </main>
    </div>
  )
}

export default App
