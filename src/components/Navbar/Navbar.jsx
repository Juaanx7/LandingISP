import './Navbar.scss';

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar__logo">
        <span className="navbar__logo-icon">📡</span>
        <span className="navbar__logo-text">VelocNet</span>
      </div>

      <nav className="navbar__menu">
        <a href="#support">Support</a>
        <a href="#plans">Plans</a>
        <a href="#coverage">Coverage</a>        
        <a href="#about">About</a>
      </nav>

      <a href="#contact" className="navbar__cta">
        Get Started
      </a>
    </header>
  );
}

export default Navbar;