import React from "react";
import { Link } from "react-router-dom";
import { Heart, Bed, Bath, Ruler } from "lucide-react";
import { formatPrice, getPropertyTypeColor } from "../../utils/helpers";

const PropertyCard = ({ property }) => {
  const [isFavorited, setIsFavorited] = React.useState(false);

  return (
    <Link to={`/property/${property.id}`}>
      <div className="card overflow-hidden group h-full flex flex-col cursor-pointer">
        {/* Image Container */}
        <div className="relative overflow-hidden bg-gray-300 h-56 lg:h-64">
          <img
            src={property.image}
            alt={property.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          
          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-wrap gap-2 z-10">
            {property.featured && (
              <span className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                Featured
              </span>
            )}
            {property.new && (
              <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                New
              </span>
            )}
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getPropertyTypeColor(property.type)}`}>
              {property.type}
            </span>
          </div>

          {/* Favorite Button */}
          <button
            onClick={(e) => {
              e.preventDefault();
              setIsFavorited(!isFavorited);
            }}
            className="absolute top-4 right-4 bg-white p-2 rounded-full hover:bg-gray-100 transition-colors z-20 shadow-md"
          >
            <Heart
              size={20}
              className={isFavorited ? "fill-red-500 text-red-500" : "text-gray-600"}
            />
          </button>

          {/* Rating Badge */}
          {property.rating && (
            <div className="absolute bottom-4 right-4 bg-black bg-opacity-70 text-white px-3 py-1 rounded-lg text-sm font-semibold">
              ⭐ {property.rating}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5 flex-1 flex flex-col justify-between">
          {/* Price */}
          <div className="mb-3">
            <p className="text-2xl font-bold text-blue-600">
              {formatPrice(property.price)}
            </p>
          </div>

          {/* Title & Location */}
          <div className="mb-4">
            <h3 className="font-bold text-gray-900 text-lg line-clamp-2 group-hover:text-blue-600 transition-colors">
              {property.title}
            </h3>
            <p className="text-gray-600 text-sm mt-1 line-clamp-1">
              📍 {property.location}
            </p>
          </div>

          {/* Description */}
          <p className="text-gray-600 text-sm mb-4 line-clamp-2">
            {property.description}
          </p>

          {/* Property Details */}
          <div className="grid grid-cols-3 gap-2 pt-4 border-t border-gray-200">
            <div className="text-center py-2">
              <div className="flex justify-center mb-1">
                <Bed size={18} className="text-blue-600" />
              </div>
              <p className="text-sm font-semibold text-gray-900">{property.beds}</p>
              <p className="text-xs text-gray-500">Beds</p>
            </div>
            <div className="text-center py-2">
              <div className="flex justify-center mb-1">
                <Bath size={18} className="text-blue-600" />
              </div>
              <p className="text-sm font-semibold text-gray-900">{property.baths}</p>
              <p className="text-xs text-gray-500">Baths</p>
            </div>
            <div className="text-center py-2">
              <div className="flex justify-center mb-1">
                <Ruler size={18} className="text-blue-600" />
              </div>
              <p className="text-sm font-semibold text-gray-900">{(property.area / 1000).toFixed(1)}k</p>
              <p className="text-xs text-gray-500">Sq Ft</p>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default PropertyCard;
