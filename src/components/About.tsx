import './About.css'

const openingHours = [
  { days: 'Monday to Thursday', time: '4:00 pm to 8:00 pm' },
  { days: 'Friday', time: 'Closed' },
  { days: 'Saturday', time: '9:00 am to 5:00 pm' },
  { days: 'Sunday', time: '9:00 am to 1:00 pm' },
]

function About() {
  return (
    <section className="section about">
      <div className="container about-grid">
        <div id="about" className="anchor-target">
          <h2>About the centre</h2>
          <p>
            Iftin means "light". The centre gives learners in Eastleigh a quiet
            place to study after school, with teachers who explain things again
            until they make sense.
          </p>
          <ul className="about-points">
            <li>Small classes: no more than 12 learners</li>
            <li>Lessons explained in English, Kiswahili and Somali</li>
            <li>A short progress report for parents every month</li>
            <li>First trial lesson is free</li>
          </ul>
        </div>

        <div id="hours" className="anchor-target hours-card">
          <h2>Opening hours</h2>
          <table className="hours-table">
            <tbody>
              {openingHours.map((row) => (
                <tr key={row.days}>
                  <th scope="row">{row.days}</th>
                  <td>{row.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

export default About
