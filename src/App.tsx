import Navbar from './components/Navbar'
import BackgroundEffects from './components/BackgroundEffects'
import BurgerShowcase from './components/BurgerShowcase'
import OrderSection from './components/OrderSection'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="relative min-h-screen bg-char-950 text-white font-body">
      <BackgroundEffects />
      <Navbar />
      <main className="relative">
        <BurgerShowcase />
        <OrderSection />
      </main>
      <Footer />
    </div>
  )
}
