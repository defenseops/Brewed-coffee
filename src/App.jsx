import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Menu from './components/Menu'
import About from './components/About'
import Featured from './components/Featured'
import Testimonials from './components/Testimonials'
import Booking from './components/Booking'
import Footer from './components/Footer'

export default function App() {
  return (
    <div style={{ background: 'var(--cream-50)' }}>
      <Navbar />
      <Hero />
      <Menu />
      <About />
      <Featured />
      <Testimonials />
      <Booking />
      <Footer />
    </div>
  )
}
