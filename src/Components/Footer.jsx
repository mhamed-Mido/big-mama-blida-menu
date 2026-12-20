
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-brand">
          <h2>
            BIG MAMA <span>BLIDA.</span>
          </h2>

          <p>
            Good food. Good mood.
            Making every meal a special moment.
          </p>
        </div>

        <div className="footer-navigation">
          <h3>QUICK LINKS</h3>

          <a href="#home">Home</a>
          <a href="#menu">Menu</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-social">
          <h3>FOLLOW US</h3>

          <a href="#" target="_blank" rel="noreferrer">
            Instagram
          </a>

          <a href="#" target="_blank" rel="noreferrer">
            Facebook
          </a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} BIG MAMA BLIDA.
          All Rights Reserved.
        </p>

        <span>Made with passion.</span>
      </div>

    </footer>
  );
}

export default Footer;
