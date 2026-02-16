import { Link } from 'react-router-dom'

const menuData = [
  {
    title: 'Espresso Drinks',
    items: [
      { name: 'Espresso', description: 'A classic shot of rich, concentrated coffee.', price: '$3.00' },
      { name: 'Double Espresso', description: 'Two shots for a bolder kick.', price: '$4.00' },
      { name: 'Americano', description: 'Espresso with hot water.', price: '$3.50' },
      { name: 'Latte', description: 'Espresso with steamed milk and a light layer of foam.', price: '$4.50' },
      { name: 'Cappuccino', description: 'Espresso with steamed milk foam.', price: '$4.00' },
      { name: 'Mocha', description: 'Espresso with chocolate and steamed milk.', price: '$5.00' },
      { name: 'Flat White', description: 'Ristretto with velvety microfoam.', price: '$4.75' },
      { name: 'Macchiato', description: 'Espresso with a dollop of foam.', price: '$3.75' },
    ],
  },
  {
    title: 'Coffee & Tea',
    items: [
      { name: 'Drip Coffee', description: 'Our freshly brewed house blend.', price: '$2.50' },
      { name: 'Cold Brew', description: 'Smooth, slow-steeped over ice.', price: '$4.00' },
      { name: 'Iced Coffee', description: 'Chilled drip with your choice of milk.', price: '$3.50' },
      { name: 'Hot Tea', description: 'Black, green, or herbal—ask for our list.', price: '$2.50' },
      { name: 'Iced Tea', description: 'House-brewed, sweetened or unsweetened.', price: '$3.00' },
      { name: 'Chai Latte', description: 'Spiced chai with steamed milk.', price: '$4.50' },
    ],
  },
  {
    title: 'Pastries & More',
    items: [
      { name: 'Croissant', description: 'Flaky butter croissant.', price: '$3.00' },
      { name: 'Chocolate Croissant', description: 'Butter croissant with dark chocolate.', price: '$3.50' },
      { name: 'Muffin', description: 'Blueberry or chocolate chip.', price: '$3.50' },
      { name: 'Scone', description: 'Plain, cranberry, or cinnamon.', price: '$3.25' },
      { name: 'Toast & Jam', description: 'Sourdough with house jam.', price: '$4.00' },
      { name: 'Avocado Toast', description: 'Sourdough, avocado, lime, and herbs.', price: '$7.00' },
    ],
  },
]

export default function Menu() {
  return (
    <div className="page-wrapper">
      <section className="menu-page">
      <h1>Our Menu</h1>
      <p className="menu-intro">Everything is made to order. Ask about dairy-free milk and customizations.</p>

      {menuData.map((section) => (
        <div key={section.title} className="menu-section">
          <h2>{section.title}</h2>
          {section.items.map((item) => (
            <div key={item.name} className="menu-item">
              <div>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
              </div>
              <span className="price">{item.price}</span>
            </div>
          ))}
        </div>
      ))}

      <div className="menu-footer">
        <p>Have allergies or dietary needs? Tell us when you order—we’re happy to help.</p>
        <Link to="/contact" className="link-more">Questions? Get in touch →</Link>
      </div>
      </section>
    </div>
  )
}
