import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Areas from './components/Areas'
import Listings from './components/Listings'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import StickyBar from './components/StickyBar'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Services />
        <Areas />
        <Listings />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <StickyBar />
    </>
  )
}
