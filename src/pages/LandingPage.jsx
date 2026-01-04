import { Link } from "react-router-dom";
import data from "../data/properties.json";
import "./LandingPage.css";

export default function LandingPage() {
  return (
    <div className="landing-page">
      {/* HERO SECTION */}
      <section className="landing-hero">
        <h1>Find Your Dream Property</h1>
        <p>
          Browse flats, houses, and apartments at the best prices.
        </p>

        <Link to="/details">
          <button className="hero-btn">
            View Properties
          </button>
        </Link>
      </section>

      {/* FEATURED PROPERTIES */}
      <section className="featured-section">
        <h2>Featured Properties</h2>

        <div className="featured-grid">
          {data.properties.slice(0, 3).map((property) => (
            <div className="featured-card" key={property.id}>
              <div className="featured-image">
                <img
                  src={property.picture}
                  alt={property.type}
                />
              </div>

              <h4>{property.type}</h4>
              <p className="featured-price">
                £{property.price.toLocaleString()}
              </p>

              <Link to={`/property/${property.id}`}>
                View More
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
