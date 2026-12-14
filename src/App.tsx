import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import About from './components/About'
import Contact from './components/Contact'

function App() {
  return (
    <div id="top">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Services />
        <About />
        <Contact />
      </main>
      <footer className="site-footer">
        <div className="container">
          <p>
            Iftin Tutoring Centre is an invented business, made for a college
            project.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
