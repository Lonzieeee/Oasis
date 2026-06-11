import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Services from '../components/Services'
import CareDelivery from '../components/CareDelivery'
import Book from '../components/Book'
import Footer from '../components/Footer'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <CareDelivery />
        <Book />
      </main>
      <Footer />
    </>
  )
}
