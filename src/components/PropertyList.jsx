import PropertyCard from "./PropertyCard";

export default function PropertyList({ properties, onFavourite }) {
  if (!properties || properties.length === 0) {
    return <p>No results found</p>;
  }

  return (
    <div className="property-grid" style={{ marginTop: "20px" }}>
      {properties.map((p) => (
        <PropertyCard
          key={p.id}
          property={p}
          onFavourite={onFavourite} 
        />
      ))}
    </div>
  );
}
