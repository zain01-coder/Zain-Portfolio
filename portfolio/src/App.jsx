import Navbar from './components/sections/Navbar.jsx'
import Hero from './components/sections/Hero.jsx'
import Process from './components/sections/Process.jsx'
import About from './components/sections/About.jsx'
import Work from './components/sections/Work.jsx'
import Contact from './components/sections/Contact.jsx'
import Footer from './components/sections/Footer.jsx'
import Loader from './components/sections/Loader.jsx'
import useIntro from './components/sections/useIntro.js'

export default function App() {
  const phase = useIntro()
  const waiting = phase !== 'starting' && phase !== 'done'

  return (
    <>
      {phase !== 'done' && <Loader phase={phase} />}

      {/* Until the loader is all but gone, the page waits: no focus, opening paused */}
      <div className="page" data-waiting={waiting} inert={waiting}>
        <Navbar />
        <main>
          <Hero ready={!waiting} />
          <About />
          <Process />
          <Work />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  )
}
