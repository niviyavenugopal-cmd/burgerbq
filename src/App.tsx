import Navbar from './components/Navbar'
import BackgroundEffects from './components/BackgroundEffects'
import HeroSection from './components/HeroSection'
import Footer from './components/Footer'
import './styles/app.css'

export default function App() {
  return (
    <div className="app">
      <BackgroundEffects />
      <Navbar />
      <main>
        <HeroSection />
      </main>
      <Footer />
    </div>
  )
}
