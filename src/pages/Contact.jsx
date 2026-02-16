import { useState } from 'react'

const hours = [
  { days: 'Monday – Friday', time: '7:00 am – 7:00 pm' },
  { days: 'Saturday – Sunday', time: '8:00 am – 6:00 pm' },
]

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <div className="page-wrapper">
      <section className="contact-page">
      <h1>Contact Us</h1>
      <p className="contact-lead">We’d love to hear from you. Reach out with questions, feedback, or just to say hello.</p>

      <div className="contact-blocks">
        <div className="contact-info">
          <h2>Find Us</h2>
          <p><strong>Address</strong></p>
          <p>maharajgung <br />Lazimpat, kathmandu</p>
          <p><strong>Phone</strong><br /><a href="tel:+11234567890">9861820876</a></p>
          <p><strong>Email</strong><br /><a href="mailto:info@thecoffeecorner.com">info@thecoffeecorner.com</a></p>
        </div>

        <div className="contact-hours">
          <h2>Hours</h2>
          {hours.map((row) => (
            <p key={row.days}><strong>{row.days}</strong><br />{row.time}</p>
          ))}
        </div>
      </div>

      <div className="contact-form-wrap">
        <h2>Send a Message</h2>
        <form className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your name"
            required
          />

          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="your@email.com"
            required
          />

          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            rows={5}
            value={formData.message}
            onChange={handleChange}
            placeholder="Your message..."
            required
          />

          <button type="submit">Send Message</button>
          {submitted && <p className="form-success">Thanks! Your message has been sent. We’ll get back to you soon.</p>}
        </form>
      </div>
      </section>
    </div>
  )
}
