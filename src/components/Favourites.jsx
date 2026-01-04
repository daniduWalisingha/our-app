import { Link } from "react-router-dom";

// Handles dropping a property into the favourites list
export default function Favourites({
  favourites,
  onAdd,
  onRemove,
  onClear,
}) {
  const handleDrop = (e) => {
    e.preventDefault();

      // Get dragged property data
    const data = e.dataTransfer.getData("property");
    if (data) {
      const property = JSON.parse(data);
      onAdd(property);
    }
  };

  return (
    <div
      onDrop={handleDrop}
      onDragOver={(e) => e.preventDefault()}
      style={{
        flex: 1,
        border: "2px dashed #aaa",
        padding: "10px",
        minHeight: "300px",
      }}
    >
      <h3>Favourites</h3>

      {favourites.map((p) => (
        <div
          key={p.id}
          draggable
          onDragStart={(e) =>
            e.dataTransfer.setData("removeId", p.id)
          }
          style={{
            border: "1px solid #ccc",
            padding: "5px",
            marginBottom: "5px",
          }}
        >
          <p>{p.type}</p>

          <Link to={`/property/${p.id}`}>
            <button
              style={{
                padding: "4px 8px",
                fontSize: "0.75rem",
                marginRight: "5px",
              }}
            >
              View more
            </button>
          </Link>

          <button
            onClick={() => onRemove(p.id)}
            style={{
              padding: "4px 8px",
              fontSize: "0.75rem",
            }}
          >
            Remove
          </button>
        </div>
      ))}

      {favourites.length > 0 && (
        <button
          onClick={onClear}
          style={{
            marginTop: "10px",
            padding: "4px 8px",
            fontSize: "0.7rem",
            borderRadius: "4px",
            backgroundColor: "#00050dff",
            border: "1px solid #ccc",
            cursor: "pointer",
          }}
        >
          Clear favourites
        </button>
      )}
    </div>
  );
}
