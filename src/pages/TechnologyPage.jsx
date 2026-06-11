import Footer from '../components/Footer'
import Navbar from '../components/Navbar'
import TechnologyAccessible from '../components/technology/TechnologyAccessible'
import TechnologyAiSupport from '../components/technology/TechnologyAiSupport'
import TechnologyCorePrinciple from '../components/technology/TechnologyCorePrinciple'
import TechnologyHero from '../components/technology/TechnologyHero'

export default function TechnologyPage() {
  return (
    <>
      <Navbar />
      <main>
        <TechnologyHero />
        <TechnologyAiSupport />
        <TechnologyCorePrinciple />
        <TechnologyAccessible />
      </main>
      <Footer />
    </>
  )
}
