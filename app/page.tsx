import Hero from '@/components/sections/Hero'
import SimulatorBanner from '@/components/sections/SimulatorBanner'
import Options from '@/components/sections/Options'
import CtaBanner from '@/components/sections/CtaBanner'
import Pricing from '@/components/sections/Pricing'
import Schedule from '@/components/sections/ScheduleComingSoon'
import CarRentals from '@/components/sections/CarRentals'
import Tuition from '@/components/sections/Tuition'
import FAQ from '@/components/sections/FAQ'
import Contact from '@/components/sections/Contact'

export default function Home() {
  return (
    <main>
      <Hero />
      <SimulatorBanner />
      <Options />
      <CtaBanner />
      <Pricing />
      <Schedule />
      <CarRentals />
      <Tuition />
      <FAQ />
      <Contact />
    </main>
  )
}
