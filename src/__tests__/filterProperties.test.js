import { filterProperties } from "../utils/filterProperties.js";

const mockProperties = [
  {
    type: "House",
    price: 300000,
    bedrooms: 3,
    location: "BR6",
    added: { day: 1, month: "January", year: 2024 },
  },
  {
    type: "Flat",
    price: 150000,
    bedrooms: 1,
    location: "NW1",
    added: { day: 1, month: "December", year: 2023 },
  },
];

test("filters by property type", () => {
  const result = filterProperties(mockProperties, { type: "House" });
  expect(result.length).toBe(1);
});

test("filters by minimum price", () => {
  const result = filterProperties(mockProperties, { minPrice: 200000 });
  expect(result.length).toBe(1);
});

test("filters by bedrooms", () => {
  const result = filterProperties(mockProperties, { minBeds: 2 });
  expect(result.length).toBe(1);
});

test("filters by postcode", () => {
  const result = filterProperties(mockProperties, { postcode: "NW" });
  expect(result.length).toBe(1);
});

test("filters by date added", () => {
  const result = filterProperties(mockProperties, {
    afterDate: "2023-12-31",
  });
  expect(result.length).toBe(1);
});

