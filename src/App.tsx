import Header from './components/Header'
import Hero from './components/Hero'

function App() {
  return (
    <div id="top">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
      </main>
    </div>
  )
}

export default App
