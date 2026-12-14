import './Hero.css'

function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div>
          <p className="hero-tag">Eastleigh, Nairobi</p>
          <h1>After-school tuition that helps your child catch up and get ahead</h1>
          <p className="hero-text">
            Small classes for Class 4 to Form 4 in Maths, English, Kiswahili,
            Science and computer skills. Evening and weekend lessons, close to
            home.
          </p>
          <div className="hero-actions">
            <a className="button" href="#contact">
              Book a free trial lesson
            </a>
            <a className="button button-outline" href="#services">
              See subjects and fees
            </a>
          </div>
        </div>

        {/* width and height let the browser keep space free before the image loads */}
        <img
          src="/images/hero.svg"
          width="800"
          height="600"
          alt="Drawing of a classroom board with a solved equation, with books and an open notebook on a desk"
        />
      </div>
    </section>
  )
}

export default Hero
