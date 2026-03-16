import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Award, Users } from "lucide-react";
import SearchBar from "../components/common/SearchBar";
import PropertyCard from "../components/common/PropertyCard";
import { PROPERTIES, FEATURED_LOCATIONS, AGENTS } from "../data/properties";
import AgentCard from "../components/common/AgentCard";

const Home = () => {
  const featuredProperties = PROPERTIES.filter((p) => p.featured).slice(0, 3);
  const topAgents = AGENTS.slice(0, 2);

  const handleSearch = (searchParams) => {
    // Navigate to listings with search params
    window.location.href = `/listings?location=${searchParams.location}&type=${searchParams.propertyType}`;
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section
        className="relative h-screen bg-cover bg-center flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&q=80')`,
          backgroundAttachment: "fixed",
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-30" />
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4 animate-fade-in-up">
            Find Your Dream Home
          </h1>
          <p className="text-xl md:text-2xl text-gray-100 mb-8 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            Discover luxury properties in prime locations across the globe
          </p>
          <Link
            to="/listings"
            className="inline-block btn-primary bg-white text-blue-600 hover:bg-gray-100 mb-12 animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            Explore Listings
            <ArrowRight className="inline-block ml-2" size={20} />
          </Link>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex items-center justify-center">
            <div className="w-1 h-2 bg-white rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="py-12 px-4 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-6xl mx-auto">
          <SearchBar onSearch={handleSearch} />
        </div>
      </section>

      {/* Featured Properties Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="section-title">Featured Properties</h2>
            <p className="section-subtitle">
              Handpicked luxury homes selected for their exceptional quality and value
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((property, index) => (
              <div
                key={property.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <PropertyCard property={property} />
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/listings" className="btn-primary">
              View All Properties
              <ArrowRight className="inline-block ml-2" size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Popular Locations Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="section-title">Popular Locations</h2>
            <p className="section-subtitle">
              Explore our featured destinations with the highest property values
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURED_LOCATIONS.map((location, index) => (
              <div
                key={location.id}
                className="card overflow-hidden group cursor-pointer animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={location.image}
                    alt={location.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-60 transition-all" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Agents Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="section-title">Meet Our Top Agents</h2>
            <p className="section-subtitle">
              Expert professionals dedicated to finding your perfect property
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            {topAgents.map((agent, index) => (
              <div
                key={agent.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <AgentCard agent={agent} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-white">
            <div className="text-center animate-fade-in-up">
              <div className="text-4xl md:text-5xl font-bold mb-2">2K+</div>
              <p className="text-blue-100 text-lg">Properties Listed</p>
            </div>
            <div className="text-center animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              <div className="text-4xl md:text-5xl font-bold mb-2">500+</div>
              <p className="text-blue-100 text-lg">Happy Clients</p>
            </div>
            <div className="text-center animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <div className="text-4xl md:text-5xl font-bold mb-2">50+</div>
              <p className="text-blue-100 text-lg">Expert Agents</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="section-title">Why Choose LuxeHomes</h2>
            <p className="section-subtitle">The benefits of choosing our platform</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card p-8 text-center hover:shadow-xl transition-all animate-fade-in-up">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Award className="text-blue-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Expert Service</h3>
              <p className="text-gray-600">
                Our experienced agents provide top-notch service for a seamless experience
              </p>
            </div>
            <div className="card p-8 text-center hover:shadow-xl transition-all animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <MapPin className="text-green-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Prime Locations</h3>
              <p className="text-gray-600">
                Curated selection of properties in the most desirable neighborhoods
              </p>
            </div>
            <div className="card p-8 text-center hover:shadow-xl transition-all animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Users className="text-purple-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Trusted Community</h3>
              <p className="text-gray-600">
                Join thousands of satisfied clients who found their dream homes with us
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="max-w-4xl mx-auto text-center text-white animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Ready to Find Your Perfect Home?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of satisfied clients and start your journey today
          </p>
          <Link to="/listings" className="inline-block btn-primary bg-white text-blue-600 hover:bg-gray-100">
            Browse Properties Now
            <ArrowRight className="inline-block ml-2" size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
