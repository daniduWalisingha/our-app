export function filterProperties(properties, criteria) {
  return properties.filter((p) => {
    /* ======================
       PROPERTY TYPE
       ====================== */
    if (
      criteria.type &&
      criteria.type !== "Any" &&
      p.type !== criteria.type
    ) {
      return false;
    }

    /* ======================
       BEDROOMS
       ====================== */
    if (criteria.minBeds && p.bedrooms < criteria.minBeds) {
      return false;
    }

    if (criteria.maxBeds && p.bedrooms > criteria.maxBeds) {
      return false;
    }

    /* ======================
       PRICE
       ====================== */
    if (criteria.minPrice && p.price < criteria.minPrice) {
      return false;
    }

    if (criteria.maxPrice && p.price > criteria.maxPrice) {
      return false;
    }

    /* ======================
       POSTCODE (PREFIX MATCH)
       ====================== */
    if (criteria.postcode) {
      const propertyLocation = p.location.toUpperCase();
      const searchPostcode = criteria.postcode.toUpperCase();

      if (!propertyLocation.includes(searchPostcode)) {
        return false;
      }
    }

    /* ======================
       DATE ADDED
       ====================== */
    if (criteria.afterDate) {
      const propertyDate = new Date(
        `${p.added.month} ${p.added.day}, ${p.added.year}`
      );

      const filterDate = new Date(criteria.afterDate);

      // Only include properties added AFTER the selected date
      if (propertyDate < filterDate) {
        return false;
      }
    }

    /* ======================
       PASSED ALL FILTERS
       ====================== */
    return true;
  });
}
