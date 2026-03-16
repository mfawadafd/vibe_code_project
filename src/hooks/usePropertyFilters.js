import { useState } from "react";

export const usePropertyFilters = (initialFilters = {}) => {
  const [filters, setFilters] = useState({
    type: initialFilters.type || "All",
    priceMin: initialFilters.priceMin || 0,
    priceMax: initialFilters.priceMax || 5000000,
    bedrooms: initialFilters.bedrooms || 0,
    location: initialFilters.location || "",
    ...initialFilters,
  });

  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setFilters({
      type: "All",
      priceMin: 0,
      priceMax: 5000000,
      bedrooms: 0,
      location: "",
    });
  };

  return { filters, updateFilter, resetFilters };
};

export const usePagination = (items, itemsPerPage = 9) => {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(items.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = items.slice(startIndex, endIndex);

  const goToPage = (page) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)));
  };

  const nextPage = () => goToPage(currentPage + 1);
  const prevPage = () => goToPage(currentPage - 1);

  return {
    currentPage,
    totalPages,
    currentItems,
    goToPage,
    nextPage,
    prevPage,
  };
};
