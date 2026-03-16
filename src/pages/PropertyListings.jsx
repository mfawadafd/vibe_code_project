import React, { useState, useMemo } from "react";
import { ArrowUpDown } from "lucide-react";
import FilterPanel from "../components/common/FilterPanel";
import PropertyGrid from "../components/common/PropertyGrid";
import Pagination from "../components/common/Pagination";
import { PROPERTIES } from "../data/properties";
import { filterProperties, sortProperties } from "../utils/helpers";
import { usePropertyFilters, usePagination } from "../hooks/usePropertyFilters";
import { EmptyState } from "../components/common/StateComponents";

const PropertyListings = () => {
  const { filters, updateFilter, resetFilters } = usePropertyFilters();
  const [sortBy, setSortBy] = useState("newest");

  // Filter and sort properties
  const filteredProperties = useMemo(() => {
    const filtered = filterProperties(PROPERTIES, filters);
    return sortProperties(filtered, sortBy);
  }, [filters, sortBy]);

  // Pagination
  const {
    currentPage,
    totalPages,
    currentItems,
    goToPage,
    nextPage,
    prevPage,
  } = usePagination(filteredProperties, 9);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
            Property Listings
          </h1>
          <p className="text-gray-600 text-lg">
            Browse our exclusive collection of luxury properties
          </p>
        </div>

        {/* Controls */}
        <div className="mb-8 card p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="text-sm text-gray-600">
            Showing {currentItems.length > 0 ? (currentPage - 1) * 9 + 1 : 0} - {Math.min(currentPage * 9, filteredProperties.length)} of {filteredProperties.length} properties
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex items-center space-x-2">
              <ArrowUpDown size={18} className="text-gray-600" />
              <select
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value);
                  goToPage(1);
                }}
                className="input-field"
              >
                <option value="newest">Newest Listings</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar - Filters */}
          <div className="lg:col-span-1 animate-fade-in-up">
            <FilterPanel
              filters={filters}
              onFilterChange={updateFilter}
              onReset={() => {
                resetFilters();
                goToPage(1);
              }}
            />
          </div>

          {/* Main Content - Properties Grid */}
          <div className="lg:col-span-3">
            {currentItems.length > 0 ? (
              <>
                <PropertyGrid properties={currentItems} columns={2} />
                {totalPages > 1 && (
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={goToPage}
                  />
                )}
              </>
            ) : (
              <EmptyState
                title="No Properties Found"
                description="Try adjusting your filters to find your perfect home"
                actionLabel="Reset Filters"
                action={() => {
                  resetFilters();
                  goToPage(1);
                }}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyListings;
