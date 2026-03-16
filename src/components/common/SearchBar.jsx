import React, { useState } from "react";
import { Search, MapPin, DollarSign, Home } from "lucide-react";

const SearchBar = ({ onSearch }) => {
  const [location, setLocation] = useState("");
  const [priceRange, setPriceRange] = useState("");
  const [propertyType, setPropertyType] = useState("All");

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch?.({ location, priceRange, propertyType });
  };

  return (
    <div className="w-full">
      <form
        onSubmit={handleSearch}
        className="bg-white rounded-xl shadow-xl p-4 md:p-6 grid grid-cols-1 md:grid-cols-4 gap-4 items-end"
      >
        {/* Location */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            <MapPin className="inline-block mr-2" size={18} />
            Location
          </label>
          <input
            type="text"
            placeholder="Enter location..."
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="input-field"
          />
        </div>

        {/* Price Range */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            <DollarSign className="inline-block mr-2" size={18} />
            Price Range
          </label>
          <select
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
            className="input-field"
          >
            <option value="">Any Price</option>
            <option value="0-500000">Up to $500K</option>
            <option value="500000-1000000">$500K - $1M</option>
            <option value="1000000-2000000">$1M - $2M</option>
            <option value="2000000-5000000">$2M - $5M</option>
            <option value="5000000-999999999">$5M+</option>
          </select>
        </div>

        {/* Property Type */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            <Home className="inline-block mr-2" size={18} />
            Type
          </label>
          <select
            value={propertyType}
            onChange={(e) => setPropertyType(e.target.value)}
            className="input-field"
          >
            <option value="All">All Types</option>
            <option value="House">House</option>
            <option value="Apartment">Apartment</option>
            <option value="Villa">Villa</option>
          </select>
        </div>

        {/* Search Button */}
        <div>
          <button
            type="submit"
            className="btn-primary w-full flex items-center justify-center space-x-2"
          >
            <Search size={20} />
            <span>Search</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default SearchBar;
