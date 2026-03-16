// Utility function to format currency
export const formatPrice = (price) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
  }).format(price);
};

// Utility function to format area
export const formatArea = (area) => {
  return `${area?.toLocaleString()} sq ft`;
};

// Get property type badge color
export const getPropertyTypeColor = (type) => {
  const colors = {
    House: "bg-blue-100 text-blue-800",
    Apartment: "bg-purple-100 text-purple-800",
    Villa: "bg-yellow-100 text-yellow-800",
  };
  return colors[type] || "bg-gray-100 text-gray-800";
};

// Filter properties based on criteria
export const filterProperties = (properties, filters) => {
  return properties.filter((property) => {
    if (filters.type && filters.type !== "All" && property.type !== filters.type) {
      return false;
    }
    if (
      filters.priceMin !== undefined &&
      property.price < filters.priceMin
    ) {
      return false;
    }
    if (
      filters.priceMax !== undefined &&
      property.price > filters.priceMax
    ) {
      return false;
    }
    if (
      filters.bedrooms &&
      property.beds < filters.bedrooms
    ) {
      return false;
    }
    if (
      filters.location &&
      !property.location.toLowerCase().includes(filters.location.toLowerCase())
    ) {
      return false;
    }
    return true;
  });
};

// Sort properties
export const sortProperties = (properties, sortBy) => {
  const sorted = [...properties];
  
  switch (sortBy) {
    case "price-low":
      return sorted.sort((a, b) => a.price - b.price);
    case "price-high":
      return sorted.sort((a, b) => b.price - a.price);
    case "newest":
      return sorted.sort((a, b) => b.id - a.id);
    case "rating":
      return sorted.sort((a, b) => b.rating - a.rating);
    default:
      return sorted;
  }
};

// Get similar properties
export const getSimilarProperties = (property, allProperties, limit = 3) => {
  return allProperties
    .filter(
      (p) =>
        p.id !== property.id &&
        (p.type === property.type ||
          Math.abs(p.price - property.price) < property.price * 0.3)
    )
    .slice(0, limit);
};
