import data from "../data/properties.json";
import PropertyList from "../components/PropertyList";

export default function BuyPage() {
  const buyProperties = data.properties.filter(
    (p) => p.purpose === "buy"
  );

  return (
    <div className="container">
      <h1 style={{
        textAlign: "center",
        textShadow: "0 2px 4px rgba(0, 0, 0, 0.25)"
      }}>Properties for Sale</h1>
      <PropertyList
        properties={buyProperties}
      />
    </div>
  );
}
