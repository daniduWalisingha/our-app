import { useParams } from "react-router-dom";
import { useState } from "react";
import propertiesData from "../data/properties.json";
import imagesData from "../data/propertyImages.json";

import {
  Tabs,
  Tab,
  Box,
  Typography,
} from "@mui/material";

import "./propertyPage.css";

export default function PropertyPage() {
  const { id } = useParams();

  // 🔒 LOGIC UNCHANGED
  const property = propertiesData.properties.find(
    (p) => p.id === id
  );

  const images = imagesData[id] || [];
  const [current, setCurrent] = useState(0);

  // UI state only (tabs)
  const [tabIndex, setTabIndex] = useState(0);

  if (!property) return <h2>Property not found</h2>;

  return (
    <div className="property-page">
      <h1>{property.type}</h1>

      {/* IMAGE SLIDER */}
      {images.length > 0 && (
        <div className="property-gallery">
          <img
            src={images[current]}
            alt={property.type}
          />

          {images.length > 1 && (
            <div>
              <button
                onClick={() =>
                  setCurrent(
                    (current - 1 + images.length) % images.length
                  )
                }
              >
                Prev
              </button>
              <button
                onClick={() =>
                  setCurrent(
                    (current + 1) % images.length
                  )
                }
              >
                Next
              </button>
            </div>
          )}
        </div>
      )}

      {/* PROPERTY INFO */}
      <div className="property-info">
        <p>
          <strong>Bedrooms:</strong> {property.bedrooms}
        </p>
        <p>
          <strong>Price:</strong> £{property.price.toLocaleString()}
        </p>
      </div>

      {/* REACT TABS */}
      <Box className="property-tabs">
        <Tabs
          value={tabIndex}
          onChange={(e, newValue) => setTabIndex(newValue)}
        >
          <Tab label="Description" />
          <Tab label="Floor Plan" />
          <Tab label="Map" />
        </Tabs>

        <Box className="tab-content">
          {tabIndex === 0 && (
            <Typography>
              {property.description}
            </Typography>
          )}

          {tabIndex === 1 && (
            <div className="floor-plan">
              <img
                src={property.floorPlan}
                alt="Floor plan"
              />
            </div>
          )}

          {tabIndex === 2 && (
            <iframe
              title="Google Map"
              src={`https://www.google.com/maps?q=${property.location}&output=embed`}
              width="100%"
              height="300"
              style={{ border: 0 }}
              loading="lazy"
            ></iframe>
          )}
        </Box>
      </Box>
    </div>
  );
}
