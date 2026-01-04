import data from "../data/properties.json";
import PropertyList from "../components/PropertyList";

export default function SellPage() {
  const sellProperties = data.properties.filter(
    (p) => p.purpose === "sell"
  );

  return (
    <div className="container">
      <h1 style={{
        textAlign: "center",
        textShadow: "0 2px 4px rgba(0, 0, 0, 0.25)"
      }}>Sell Your Property</h1>
      <PropertyList
        properties={sellProperties}
      />
    </div>
  );
}
