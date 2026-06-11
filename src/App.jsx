import { BrowserRouter, Route, Routes } from 'react-router-dom'
import LanguageNoticeBanner from './components/LanguageNoticeBanner'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import HomePage from './pages/HomePage'
import TechnologyPage from './pages/TechnologyPage'

function App() {
  return (
    <BrowserRouter>
      <LanguageNoticeBanner />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/technology" element={<TechnologyPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
