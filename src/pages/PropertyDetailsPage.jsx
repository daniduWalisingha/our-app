import { useState } from "react";
import data from "../data/properties.json";

import PropertyList from "../components/PropertyList";

export default function PropertyPage() {
    // Load ALL properties initially
  const [results] = useState(data.properties);

  return (
    <div className="page">
      <h1 style={{
        textAlign: "center",
        textShadow: "0 2px 4px rgba(0, 0, 0, 0.25)"
      }}>Available Properties</h1>      
      <PropertyList properties={results} />
    </div>
  );
}