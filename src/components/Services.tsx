import { services } from '../services'
import './Services.css'

// Shows 2500 as "KES 2,500"
const feeFormat = new Intl.NumberFormat('en-KE')

function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <h2>Subjects and fees</h2>
        <p className="section-intro">
          Every class has at most 12 learners, so the teacher has time for each
          one. Fees are per month for two lessons a week.
        </p>

        <ul className="service-grid">
          {services.map((service) => (
            <li key={service.id} className="service-card">
              <img
                src={service.image}
                width="600"
                height="360"
                alt={service.imageAlt}
                loading="lazy"
              />
              <div className="service-body">
                <h3>{service.name}</h3>
                <p>{service.description}</p>
                <p className="service-meta">
                  <span>{service.levels}</span>
                  <strong>KES {feeFormat.format(service.monthlyFee)} / month</strong>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Services
