import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  Bed,
  Bath,
  Ruler,
  MapPin as Map,
  Phone,
  Mail,
} from "lucide-react";
import PropertyCard from "../components/common/PropertyCard";
import AgentCard from "../components/common/AgentCard";
import { PROPERTIES, AGENTS } from "../data/properties";
import { formatPrice, formatArea, getSimilarProperties } from "../utils/helpers";
import { ErrorMessage } from "../components/common/StateComponents";

const PropertyDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const property = PROPERTIES.find((p) => p.id === parseInt(id));
  const agent = AGENTS[0]; // Default agent

  if (!property) {
    return (
      <ErrorMessage
        message="Property not found"
        onRetry={() => navigate("/listings")}
      />
    );
  }

  const similarProperties = getSimilarProperties(property, PROPERTIES);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % property.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex(
      (prev) => (prev - 1 + property.images.length) % property.images.length
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Image Gallery */}
      <div className="relative h-screen md:h-96 lg:h-screen bg-gray-900 overflow-hidden animate-fade-in">
        <img
          src={property.images[currentImageIndex]}
          alt={property.title}
          className="w-full h-full object-cover"
        />

        {/* Navigation Buttons */}
        {property.images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded-full hover:bg-gray-100 transition-colors z-10 shadow-lg"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded-full hover:bg-gray-100 transition-colors z-10 shadow-lg"
            >
              <ChevronRight size={24} />
            </button>
          </>
        )}

        {/* Image Counter */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-60 text-white px-4 py-2 rounded-full text-sm font-semibold">
          {currentImageIndex + 1} / {property.images.length}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
        {/* Back Button */}
        <button
          onClick={() => navigate("/listings")}
          className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 mb-8 font-semibold"
        >
          <ChevronLeft size={20} />
          <span>Back to Listings</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 animate-fade-in-up">
            {/* Title and Price */}
            <div className="mb-8">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
                {property.title}
              </h1>
              <div className="flex items-center space-x-2 text-gray-600 mb-4">
                <MapPin size={20} />
                <span className="text-xl">{property.location}</span>
              </div>
              <p className="text-gray-600 mb-4">{property.address}</p>
              <p className="text-4xl font-bold text-blue-600">
                {formatPrice(property.price)}
              </p>
            </div>

            {/* Property Details */}
            <div className="grid grid-cols-3 gap-4 mb-8 card p-6">
              <div className="text-center">
                <Bed size={32} className="text-blue-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-gray-900">{property.beds}</p>
                <p className="text-gray-600 font-semibold">Bedrooms</p>
              </div>
              <div className="text-center">
                <Bath size={32} className="text-blue-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-gray-900">{property.baths}</p>
                <p className="text-gray-600 font-semibold">Bathrooms</p>
              </div>
              <div className="text-center">
                <Ruler size={32} className="text-blue-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-gray-900">
                  {(property.area / 1000).toFixed(1)}k
                </p>
                <p className="text-gray-600 font-semibold">Sq Ft</p>
              </div>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                About this property
              </h2>
              <p className="text-gray-700 leading-relaxed text-lg">
                {property.description}
              </p>
            </div>

            {/* Features */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Features</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {property.features.map((feature, index) => (
                  <div key={index} className="card p-4 text-center hover:shadow-lg transition-shadow">
                    <p className="font-semibold text-gray-900">{feature}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Location Map */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Location</h2>
              <div className="card p-6 bg-gray-100 rounded-xl flex items-center justify-center h-96">
                <div className="text-center">
                  <Map size={48} className="text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-600">
                    Map integration would be displayed here
                  </p>
                  <p className="text-sm text-gray-500 mt-2">
                    Coordinates: {property.coordinates.lat}, {property.coordinates.lng}
                  </p>
                </div>
              </div>
            </div>

            {/* Similar Properties */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Similar Properties
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {similarProperties.map((prop, index) => (
                  <div
                    key={prop.id}
                    className="animate-fade-in-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <PropertyCard property={prop} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            {/* Agent Card */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Listed by Agent
              </h3>
              <AgentCard agent={agent} />
            </div>

            {/* Contact Box */}
            <div className="card p-6 sticky top-24">
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                Interested in this property?
              </h3>
              <form className="space-y-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="input-field"
                  required
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="input-field"
                  required
                />
                <input
                  type="tel"
                  placeholder="Your Phone"
                  className="input-field"
                  required
                />
                <textarea
                  placeholder="Your Message"
                  rows="4"
                  className="input-field resize-none"
                  defaultValue={`I'm interested in ${property.title} listed at ${formatPrice(property.price)}`}
                />
                <button
                  type="submit"
                  className="btn-primary w-full"
                  onClick={(e) => {
                    e.preventDefault();
                    alert("Thank you for your interest! We will contact you soon.");
                  }}
                >
                  Contact Agent
                </button>
              </form>

              {/* Quick Contact */}
              <div className="mt-6 pt-6 border-t border-gray-200 space-y-3">
                <a
                  href={`tel:${agent.phone}`}
                  className="flex items-center space-x-3 text-gray-700 hover:text-blue-600 transition-colors"
                >
                  <Phone size={20} />
                  <span>{agent.phone}</span>
                </a>
                <a
                  href={`mailto:${agent.email}`}
                  className="flex items-center space-x-3 text-gray-700 hover:text-blue-600 transition-colors break-all"
                >
                  <Mail size={20} />
                  <span className="text-sm">{agent.email}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;
