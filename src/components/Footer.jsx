import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  return (
    <footer>
      <section className="footer">
        <div className="box-container">
          <div className="box">
            <h3>Your trusted partner in real estate since 2020</h3>
          </div>

          <div className="box">
            <h3>Quick links</h3>
            <Link to="/">
              <i className="fas fa-angle-right"></i> Home
            </Link>
            <Link to="/buy">
              <i className="fas fa-angle-right"></i> Buy
            </Link>
            <Link to="/sell">
              <i className="fas fa-angle-right"></i> Sell
            </Link>
            <Link to="/search">
              <i className="fas fa-angle-right"></i> Search
            </Link>
            <Link to="/Details">
              <i className="fas fa-angle-right"></i> Property
            </Link>
            

          </div>
          
          <div className="box">
            <h3>Follow us</h3>
            <a href="https://facebook.com" target="_blank" rel="noreferrer">
              <i className="fab fa-facebook"></i> Facebook
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer">
              <i className="fab fa-twitter"></i> Twitter
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              <i className="fab fa-instagram"></i> Instagram
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">
              <i className="fab fa-linkedin"></i> Linkedin
            </a>
            <Link to="/contact">
              <i className="fas fa-angle-right"></i> contact
            </Link>
          </div>

        </div>

        <div className="credit">
          <Link to="/">
            <img
              src="/images/LOGO.png"
              alt="logo"
              style={{ width: "8rem", height: "auto" }}
            />
          </Link>
          <p>&copy; All rights reserved.</p>
        </div>
      </section>
    </footer>
  );
}
