import { useState } from "react";
import data from "../data/properties.json";
import { filterProperties } from "../utils/filterProperties";
import SearchForm from "../components/SearchForm";
import PropertyList from "../components/PropertyList";
import Favourites from "../components/Favourites";

import "./searchPage.css";

export default function SearchPage() {
  // 🔒 ORIGINAL LOGIC — UNCHANGED
  const [results, setResults] = useState(data?.properties || []);
  const [favourites, setFavourites] = useState([]);

  // 🔒 ORIGINAL LOGIC — UNCHANGED
  const handleSearch = (criteria) => {
    const filtered = filterProperties(data.properties, criteria);
    setResults(filtered);
  };

  // 🔒 ORIGINAL LOGIC — UNCHANGED
  const addToFavourites = (property) => {
    setFavourites((prev) => {
      if (prev.some((p) => p.id === property.id)) return prev;
      return [...prev, property];
    });
  };

  const removeFromFavourites = (id) => {
    setFavourites((prev) => prev.filter((p) => p.id !== id));
  };

  const clearFavourites = () => {
    setFavourites([]);
  };

  return (
    <div className="search-page">
      <div className="search-main">
        <SearchForm onSearch={handleSearch} />

        <PropertyList
          properties={results}
          onFavourite={addToFavourites}
        />
      </div>

      <aside className="search-sidebar">
        <Favourites
          favourites={favourites}
          onAdd={addToFavourites}
          onRemove={removeFromFavourites}
          onClear={clearFavourites}
        />
      </aside>
    </div>
  );
}
