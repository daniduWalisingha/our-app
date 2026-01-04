import { Link } from "react-router-dom";
import "./PropertyCard.css";

export default function PropertyCard({ property, onFavourite }) {
  if (!property) return null;

  const handleDragStart = (e) => {
    e.dataTransfer.setData("property", JSON.stringify(property));
  };

  return (
    <div
      className="property-card"
      draggable
      onDragStart={handleDragStart}
    >
      {/* LEFT: IMAGE */}
      <div className="property-card-image">
        {property.picture && (
          <img
            src={property.picture}
            alt={property.type}
          />
        )}
      </div>

      {/* RIGHT: CONTENT */}
      <div className="property-card-content">
        <h2>{property.type ?? "N/A"}</h2>
        
          {/* JSX auto-escapes content */}

        <p className="price">
          £{property.price?.toLocaleString() ?? "N/A"}
        </p>

        <p>
          <strong>Bedrooms:</strong>{" "}
          {property.bedrooms ?? "N/A"}
        </p>

        <p>
          <strong>Location:</strong>{" "}
          {property.location ?? "N/A"}
        </p>

        <p className="description">
          {property.description ?? ""}
        </p>

        <div className="property-card-actions">
          <Link to={`/property/${property.id}`}>
            <button className="primary-btn">
              View more
            </button>
          </Link>

          {onFavourite && (
            <button
              className="favourite-btn"
              onClick={() => onFavourite(property)}
            >
              ❤️ Favourite
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
