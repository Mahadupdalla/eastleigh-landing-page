import Header from './components/Header'

function App() {
  return (
    <div id="top">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <div className="container section">
          <h1>Iftin Tutoring Centre</h1>
        </div>
      </main>
    </div>
  )
}

export default App
