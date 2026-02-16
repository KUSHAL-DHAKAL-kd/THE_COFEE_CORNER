import { Link } from 'react-router-dom'

const featuredDrinks = [
  { name: 'Espresso', description: 'A classic shot of rich, concentrated coffee.', img: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=300&h=200&fit=crop' },
  { name: 'Latte', description: 'Smooth, steamed milk with a shot of espresso.', img: 'https://images.unsplash.com/photo-1561882468-9110e03e0f78?w=300&h=200&fit=crop' },
  { name: 'Cappuccino', description: 'Espresso with steamed milk foam and a sprinkle of chocolate.', img: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=300&h=200&fit=crop' },
]

const COFFEE_HERO_FALLBACK = 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200&h=600&fit=crop'

export default function Home() {
  return (
    <div className="page-wrapper page-home">
      <section className="hero">
        <img
          src="/images/color.jpg"
          alt="Coffee at The Coffee Corner"
          className="hero-image"
          onError={(e) => {
            e.target.onerror = null
            e.target.src = COFFEE_HERO_FALLBACK
          }}
        />
      </section>

      <section className="about-summary">
        <h2>Our Story</h2>
        <p>We are passionate about bringing you the finest coffee beans from around the world. Every cup is a masterpiece, crafted with care and dedication.</p>
        <p>Stop by for a cozy seat, free Wi‑Fi, and a drink made just the way you like it.</p>
        <Link to="/about" className="link-more">Learn more about us →</Link>
      </section>

      <section className="featured-items">
        <h2>Featured Drinks</h2>
        <p className="featured-intro">Some of our most loved picks—try them hot or iced.</p>
        <div className="item-grid">
          {featuredDrinks.map((item) => (
            <div key={item.name} className="item">
              <img src={item.img} alt={item.name} />
              <h3>{item.name}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
        <Link to="/menu" className="cta-button cta-secondary">View full menu</Link>
      </section>

      <section className="visit-teaser">
        <h2>Visit Us</h2>
        <p>maharajgunj, lazimpat, kathmandu</p>
        <p>Mon–Fri 7am–7pm · Sat–Sun 8am–6pm</p>
        <Link to="/contact" className="cta-button">Contact & directions</Link>
      </section>
    </div>
  )
}
