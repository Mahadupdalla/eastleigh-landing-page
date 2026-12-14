import './Contact.css'

// Placeholder contact details: this is an invented business.
const PHONE_DISPLAY = '0700 000 000'
const PHONE_LINK = 'tel:+254700000000'
const EMAIL = 'hello@iftin-tutoring.example'

function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <h2>Visit or call us</h2>
        <p className="section-intro">
          Come with your child for a free trial lesson. No booking fee.
        </p>

        <div className="contact-grid">
          <div className="contact-item">
            <h3>Where</h3>
            <p>
              2nd floor, Example Plaza
              <br />
              First Avenue, Eastleigh
              <br />
              Nairobi
            </p>
          </div>

          <div className="contact-item">
            <h3>Phone</h3>
            <p>{PHONE_DISPLAY}</p>
            <a className="button" href={PHONE_LINK}>
              Call now
            </a>
          </div>

          <div className="contact-item">
            <h3>Email</h3>
            <p className="contact-email">{EMAIL}</p>
            <a className="button button-outline" href={`mailto:${EMAIL}`}>
              Send an email
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
