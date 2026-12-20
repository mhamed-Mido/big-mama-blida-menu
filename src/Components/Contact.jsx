import './Contact.css'
function Contact() {
  return (
    <section className="contact-section" id="contact">

      <div className="contact-container">

        <div className="contact-info">
          <span className="contact-tag">GET IN TOUCH</span>

          <h2>
            LET'S TALK
            <span> FOOD.</span>
          </h2>

          <p>
            Have a question? Want to know more about our menu?
            Get in touch with Big Mama!
          </p>

          <div className="contact-buttons">
            <a
              href="https://wa.me/213XXXXXXXXX"
              target="_blank"
              rel="noreferrer"
              className="contact-button whatsapp"
            >
              WhatsApp
            </a>

            <a
              href="https://maps.google.com/?q=Big+Mama+Blida"
              target="_blank"
              rel="noreferrer"
              className="contact-button maps"
            >
              Find Us
            </a>
          </div>
        </div>

        <div className="contact-details">

          <div className="contact-detail">
            <span className="detail-label">PHONE</span>
            <p>+213 XX XX XX XX</p>
          </div>

          <div className="contact-detail">
            <span className="detail-label">LOCATION</span>
            <p>Blida, Algeria</p>
          </div>

          <div className="contact-detail">
            <span className="detail-label">OPENING HOURS</span>
            <p>Coming Soon</p>
          </div>

          <div className="contact-detail">
            <span className="detail-label">FOLLOW US</span>
            <div className="social-links">
              <a href="#" target="_blank" rel="noreferrer">Instagram</a>
              <a href="#" target="_blank" rel="noreferrer">Facebook</a>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Contact;
