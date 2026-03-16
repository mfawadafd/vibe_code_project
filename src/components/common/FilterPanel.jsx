import React from "react";
import { ChevronUp, ChevronDown, Filter, X } from "lucide-react";

const FilterPanel = ({ filters, onFilterChange, onReset }) => {
  const [expandedSections, setExpandedSections] = React.useState({
    type: true,
    price: true,
    bedrooms: false,
    location: false,
  });

  const toggleSection = (section) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-gray-900 flex items-center space-x-2">
          <Filter size={20} />
          <span>Filter Properties</span>
        </h3>
        <button
          onClick={onReset}
          className="text-blue-600 hover:text-blue-700 text-sm font-semibold flex items-center space-x-1"
        >
          <X size={16} />
          <span>Reset</span>
        </button>
      </div>

      {/* Property Type */}
      <div className="mb-6 pb-6 border-b border-gray-200">
        <button
          onClick={() => toggleSection("type")}
          className="w-full flex items-center justify-between mb-4"
        >
          <h4 className="font-semibold text-gray-900">Property Type</h4>
          {expandedSections.type ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>
        {expandedSections.type && (
          <div className="space-y-3">
            {["All", "House", "Apartment", "Villa"].map((type) => (
              <label key={type} className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="radio"
                  name="type"
                  value={type}
                  checked={filters.type === type}
                  onChange={(e) => onFilterChange("type", e.target.value)}
                  className="w-4 h-4 text-blue-600"
                />
                <span className="text-gray-700">{type}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Price Range */}
      <div className="mb-6 pb-6 border-b border-gray-200">
        <button
          onClick={() => toggleSection("price")}
          className="w-full flex items-center justify-between mb-4"
        >
          <h4 className="font-semibold text-gray-900">Price Range</h4>
          {expandedSections.price ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>
        {expandedSections.price && (
          <div className="space-y-4">
            <div>
              <label className="text-sm text-gray-600 mb-2 block">
                Min Price: ${(filters.priceMin / 1000).toFixed(0)}K
              </label>
              <input
                type="range"
                min="0"
                max="5000000"
                step="100000"
                value={filters.priceMin}
                onChange={(e) => onFilterChange("priceMin", parseInt(e.target.value))}
                className="w-full"
              />
            </div>
            <div>
              <label className="text-sm text-gray-600 mb-2 block">
                Max Price: ${(filters.priceMax / 1000).toFixed(0)}K
              </label>
              <input
                type="range"
                min="0"
                max="5000000"
                step="100000"
                value={filters.priceMax}
                onChange={(e) => onFilterChange("priceMax", parseInt(e.target.value))}
                className="w-full"
              />
            </div>
          </div>
        )}
      </div>

      {/* Bedrooms */}
      <div className="mb-6 pb-6 border-b border-gray-200">
        <button
          onClick={() => toggleSection("bedrooms")}
          className="w-full flex items-center justify-between mb-4"
        >
          <h4 className="font-semibold text-gray-900">Bedrooms</h4>
          {expandedSections.bedrooms ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>
        {expandedSections.bedrooms && (
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((beds) => (
              <label key={beds} className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="radio"
                  name="bedrooms"
                  value={beds}
                  checked={filters.bedrooms === beds}
                  onChange={(e) => onFilterChange("bedrooms", parseInt(e.target.value))}
                  className="w-4 h-4 text-blue-600"
                />
                <span className="text-gray-700">{beds}+ Bedrooms</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Location */}
      <div>
        <button
          onClick={() => toggleSection("location")}
          className="w-full flex items-center justify-between mb-4"
        >
          <h4 className="font-semibold text-gray-900">Location</h4>
          {expandedSections.location ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>
        {expandedSections.location && (
          <input
            type="text"
            placeholder="Enter location..."
            value={filters.location}
            onChange={(e) => onFilterChange("location", e.target.value)}
            className="input-field"
          />
        )}
      </div>
    </div>
  );
};

export default FilterPanel;
