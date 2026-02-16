import { Link } from 'react-router-dom'

const values = [
  { title: 'Quality', text: 'We source beans from trusted farms and roast in small batches for the best flavor.' },
  { title: 'Community', text: 'The Coffee Corner is a place for everyone—to work, meet friends, or simply unwind.' },
  { title: 'Sustainability', text: 'We care about the planet and support sustainable growing and packaging where we can.' },
]

export default function About() {
  return (
    <div className="page-wrapper">
      <section className="about-page">
        <h1>About The Coffee Corner</h1>

      <div className="about-story">
        <p>Our journey began with a simple passion: to brew the perfect cup of coffee. Founded in 2020, we’ve dedicated ourselves to sourcing the highest quality beans from sustainable farms around the globe.</p>
        <p>Our mission is to create a welcoming space where the community can gather, relax, and enjoy expertly crafted beverages. We believe that great coffee is more than just a drink—it’s an experience.</p>
      </div>

      <div className="about-image-wrap">
        <img
          src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&h=400&fit=crop"
          alt="The Coffee Corner cafe interior"
          className="about-image"
        />
      </div>

      <h2 className="about-values-title">What We Stand For</h2>
      <div className="about-values">
        {values.map((v) => (
          <div key={v.title} className="about-value-card">
            <h3>{v.title}</h3>
            <p>{v.text}</p>
          </div>
        ))}
      </div>

      <div className="about-cta">
        <p>Come see us and taste the difference.</p>
        <Link to="/contact" className="cta-button">Visit & contact us</Link>
      </div>
      </section>
    </div>
  )
}
