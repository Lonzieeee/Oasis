import AboutHero from '../components/about/AboutHero'
import AboutMissionVision from '../components/about/AboutMissionVision'
import AboutOverview from '../components/about/AboutOverview'
import AboutInnovation from '../components/about/AboutInnovation'
import AboutStats from '../components/about/AboutStats'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        <AboutHero />
        <AboutOverview />
        <AboutMissionVision />
        <AboutStats />
        <AboutInnovation />
      </main>
      <Footer />
    </>
  )
}
