import './Navbar.css'
function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        BIG MAMA<span>.</span>
      </div>

      <ul className="navbar-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#menu">Menu</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
 
    </nav>
  );
}

export default Navbar;
