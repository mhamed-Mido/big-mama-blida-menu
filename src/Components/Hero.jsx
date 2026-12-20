import './Hero.css'
import heroFood from "../assets/Logo.png"
function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-content">
        <span className="hero-tag">
          WELCOME TO BIG MAMA
        </span>

        <h1>
          BIG MAMA
          <br />
          <span>BLIDA</span>
        </h1>

        <p>
          Discover our delicious menu and
          enjoy every bite.
        </p>

        <a href="#menu" className="hero-button">
          Explore Menu
        </a>
      </div>

      <div className="hero-image">
        <img src={heroFood} alt="Big Mama delicious food"/>
      </div>

    </section>
  );
}

export default Hero;
