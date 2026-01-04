import {
  TextField,
  Button,
  MenuItem,
  Box,
} from "@mui/material";
import "./searchForm.css";

export default function SearchForm({ onSearch }) {
  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;

    onSearch({
      type: form.type.value,
      minPrice: Number(form.minPrice.value),
      maxPrice: Number(form.maxPrice.value),
      minBeds: Number(form.minBeds.value),
      maxBeds: Number(form.maxBeds.value),
      postcode: form.postcode.value,
      afterDate: form.afterDate.value,
    });
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      className="search-form"
      sx={{
        display: "grid",
        gap: "10px",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
      }}
    >
      {/* PROPERTY TYPE */}
      <TextField
        select
        name="type"
        label="Property Type"
        defaultValue="Any"
      >
        <MenuItem value="Any">Any</MenuItem>
        <MenuItem value="House">House</MenuItem>
        <MenuItem value="Flat">Flat</MenuItem>
      </TextField>

      {/* PRICE */}
      <TextField
        type="number"
        name="minPrice"
        label="Min Price"
      />
      <TextField
        type="number"
        name="maxPrice"
        label="Max Price"
      />

      {/* BEDROOMS */}
      <TextField
        type="number"
        name="minBeds"
        label="Min Beds"
      />
      <TextField
        type="number"
        name="maxBeds"
        label="Max Beds"
      />

      {/* POSTCODE */}
      <TextField
        type="text"
        name="postcode"
        label="Postcode Area"
        placeholder="e.g. BR6"
      />

      {/* DATE */}
      <TextField
        type="date"
        name="afterDate"
        label="Added After"
        InputLabelProps={{ shrink: true }}
      />

      {/* SUBMIT */}
      <Button
        type="submit"
        variant="contained"
        size="large"
      >
        Search
      </Button>
    </Box>
  );
}
