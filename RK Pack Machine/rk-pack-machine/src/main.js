
import './style.css'
import foilSealingImage from './foil-sealing.webp.jpeg'

const machines = [
  {
    name: 'Liquid Filling Machine',
    price: '₹85,000',
    image: '/products/liquid.webp',
    description: 'Efficient liquid filling solutions for accurate and consistent packaging.',
    models: ['Servo Model', 'Gravity Model', 'Flowmeter Model', 'Volumetric Model']
  },
  {
    name: 'Powder Filling Machine',
    price: '₹65,000',
    image: '/products/powder.webp',
    description: 'Designed for filling powder products into different types of packages.'
  },
  {
    name: 'Overwrapping Machine',
    price: 'Contact for Price',
    image: '/products/overwrapping.webp',
    description: 'Packaging solution for wrapping products with a neat outer finish.'
  },
  {
    name: 'Foil Sealing Machine',
    price: 'Contact for Price',
    image: foilSealingImage,
    description: 'Equipment designed for sealing containers using foil sealing technology.'
  },
  {
    name: 'Capping Machine',
    price: 'Contact for Price',
    image: '/products/capping.webp',
    description: 'Designed to help secure caps on bottles and containers.'
  },
  {
    name: 'Pouch Packing Machine',
    price: 'Contact for Price',
    image: '/products/pouch-packing.webp',
    description: 'Packaging equipment for filling and packing products in pouches.'
  },
  {
    name: 'SS Chain Conveyor',
    price: 'Contact for Price',
    image: '/products/ss-chain-conveyor.webp',
    description: 'Stainless steel conveyor solution for industrial material movement.'
  }
]

const phone1 = '9561245990'
const phone2 = '9892906532'

document.querySelector('#app').innerHTML = `
  <header class="header">
    <a href="#home" class="brand">
      <img src="/logo.jpeg" alt="RK Pack Machines Logo">
    </a>

    <div class="brand-address">
      <strong>RK PACK MACHINES</strong>
      <span>Raniya, Kanpur Nagar, Uttar Pradesh</span>
    </div>

    <button class="menu-toggle" id="menuToggle" aria-label="Toggle menu">☰</button>

    <nav id="navigation">
      <a href="#home">Home</a>
      <a href="#about">About Us</a>
      <a href="#services">Services</a>
      <a href="#gallery">Gallery</a>
      <a href="#contact">Contact Us</a>
    </nav>
  </header>

  <main>
    <section class="hero-section" id="home">
      <div class="hero-content">
        <span class="eyebrow">WELCOME TO RK PACK MACHINES</span>
        <h1>Smart Packaging Solutions for <span>Modern Industries</span></h1>
        <p>
          Explore our range of filling, sealing, wrapping and packaging
          machinery designed for industrial packaging needs.
        </p>

        <div class="hero-buttons">
          <a href="#machines" class="btn-primary">Explore Machines →</a>
          <a href="#contact" class="btn-outline">Get In Touch</a>
        </div>

        <div class="hero-location">📍 Raniya, Kanpur Nagar</div>
      </div>

      <div class="hero-image">
        <img
          src="/products/liquid.webp"
          alt="Liquid Filling Machine"
        >
        <div class="image-label">
          <strong>RK PACK MACHINES</strong>
          <span>Packaging Machinery Solutions</span>
        </div>
      </div>
    </section>

    <section class="about-section" id="about">
      <div class="section-heading">
        <span>ABOUT OUR COMPANY</span>
        <h2>Welcome to RK Pack Machines</h2>
        <p>
          We offer a range of industrial packaging machinery including
          liquid filling, powder filling, sealing, capping and conveyor
          equipment.
        </p>
      </div>
    </section>

    <section class="machines-section" id="machines">
      <div class="section-heading">
        <span>OUR MACHINERY</span>
        <h2>Explore Our Machines</h2>
        <p>Find suitable packaging machinery for your business requirements.</p>
      </div>

      <div class="machine-grid">
        ${machines.map((machine, index) => `
          <article class="machine-card">
            <div class="machine-image">
              <img
                src="${machine.image}"
                alt="${machine.name}"
                loading="lazy"
              >
              <span class="machine-number">0${index + 1}</span>
            </div>

            <div class="machine-info">
              <h3>${machine.name}</h3>
              <p>${machine.description}</p>

              ${machine.models ? `
                <div class="models">
                  <strong>Available Models:</strong>
                  ${machine.models.map(model => `<span>${model}</span>`).join('')}
                </div>
              ` : ''}

              <div class="machine-bottom">
                <strong>${machine.price}</strong>
                <a href="#contact">Enquire Now →</a>
              </div>
            </div>
          </article>
        `).join('')}
      </div>
    </section>

    <section class="services-section" id="services">
      <div class="section-heading">
        <span>OUR SERVICES</span>
        <h2>Packaging Machinery Solutions</h2>
      </div>

      <div class="service-grid">
        <div class="service-card">
          <span>⚙️</span>
          <h3>Machinery Solutions</h3>
          <p>Explore different packaging machinery options.</p>
        </div>

        <div class="service-card">
          <span>🛠️</span>
          <h3>Technical Assistance</h3>
          <p>Contact our team for machine-related enquiries.</p>
        </div>

        <div class="service-card">
          <span>📞</span>
          <h3>Customer Support</h3>
          <p>Connect with our proprietors for assistance.</p>
        </div>
      </div>
    </section>

    <section class="gallery-section" id="gallery">
      <div class="section-heading">
        <span>OUR MACHINERY</span>
        <h2>Machine Gallery</h2>
        <p>A glimpse of industrial machinery and packaging equipment.</p>
      </div>

      <div class="gallery-grid">
        ${machines.map(machine => `
          <div class="gallery-item">
            <img
              src="${machine.image}"
              alt="${machine.name}"
              loading="lazy"
            >
            <h3>${machine.name}</h3>
          </div>
        `).join('')}
      </div>
    </section>

    <section class="contact-section" id="contact">
      <div class="section-heading">
        <span>GET IN TOUCH</span>
        <h2>Contact RK Pack Machines</h2>
        <p>Have a machinery enquiry? Contact our proprietors directly.</p>
      </div>

      <div class="contact-grid">
        <div class="contact-card">
          <h3>Ramesh Yadav</h3>
          <p>Proprietor</p>
          <strong>+91 ${phone1}</strong>

          <div class="contact-actions">
            <a href="tel:${phone1}" class="call-btn">☎ Call Now</a>
            <a
              href="https://wa.me/91${phone1}"
              target="_blank"
              rel="noopener"
              class="whatsapp-btn"
            >WhatsApp</a>
          </div>
        </div>

        <div class="contact-card">
          <h3>Shailesh Yadav</h3>
          <p>Proprietor</p>
          <strong>+91 ${phone2}</strong>

          <div class="contact-actions">
            <a href="tel:${phone2}" class="call-btn">☎ Call Now</a>
            <a
              href="https://wa.me/91${phone2}"
              target="_blank"
              rel="noopener"
              class="whatsapp-btn"
            >WhatsApp</a>
          </div>
        </div>

        <div class="contact-card email-card">
          <h3>Email Us</h3>
          <p>For business and machine enquiries</p>
          <strong>rkpackmachine1984@gmail.com</strong>
          <a class="btn-primary" href="mailto:rkpackmachine1984@gmail.com">
            Send Email →
          </a>
        </div>

        <div class="contact-card address-card">
          <h3>Our Location</h3>
          <p>RK Pack Machines</p>
          <strong>Raniya, Kanpur Nagar, Uttar Pradesh</strong>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Raniya+Kanpur+Nagar"
            target="_blank"
            rel="noopener"
          >View Location →</a>
        </div>
      </div>

      <div class="enquiry-box">
        <h3>Send Your Enquiry</h3>
        <p>Fill in your details and our team can get back to you.</p>

        <form id="enquiryForm">
          <input type="text" name="name" placeholder="Your Name" required>
          <input type="email" name="email" placeholder="Your Email" required>
          <input type="tel" name="phone" placeholder="Phone Number" required>
          <textarea name="message" placeholder="Your Message" required></textarea>

          <button type="submit" class="btn-primary">
            Submit Enquiry →
          </button>

          <p id="formStatus"></p>
        </form>
      </div>
    </section>
  </main>

  <footer>
    <img src="/logo.jpeg" alt="RK Pack Machines Logo">
    <h3>RK PACK MACHINES</h3>
    <p>Raniya, Kanpur Nagar, Uttar Pradesh</p>
    <p>© ${new Date().getFullYear()} RK Pack Machines. All Rights Reserved.</p>
  </footer>
`

document.querySelector('#menuToggle').addEventListener('click', () => {
  document.querySelector('#navigation').classList.toggle('active')
})

document.querySelectorAll('#navigation a').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelector('#navigation').classList.remove('active')
  })
})

document.querySelector('#enquiryForm').addEventListener('submit', event => {
  event.preventDefault()

  document.querySelector('#formStatus').textContent =
    'Email service will be connected in the next step.'
})
