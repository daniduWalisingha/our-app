import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <header className="header">
      <div className="navbar">
        {/* Logo */}
        <div className="logo">
          <img src="/images/LOGO.png" alt="PrimeNest" />
        </div>

        {/* Navigation */}
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/buy">Buy</Link></li>
          <li><Link to="/details">Property</Link></li>
          <li><Link to="/sell">Sell</Link></li>
          <li><Link to="/search">Search</Link></li>
        </ul>
      </div>
    </header>
  );
}
