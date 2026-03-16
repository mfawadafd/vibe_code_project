import React from "react";
import { Star, MapPin, Phone, Mail } from "lucide-react";

const AgentCard = ({ agent }) => {
  return (
    <div className="card p-6 text-center hover:shadow-2xl transition-shadow">
      {/* Agent Image */}
      <div className="mb-6">
        <img
          src={agent.image}
          alt={agent.name}
          className="w-24 h-24 rounded-full mx-auto object-cover border-4 border-blue-100"
        />
      </div>

      {/* Agent Info */}
      <h3 className="text-xl font-bold text-gray-900 mb-1">{agent.name}</h3>
      <p className="text-blue-600 font-semibold mb-4">{agent.title}</p>

      {/* Bio */}
      <p className="text-gray-600 text-sm mb-6 line-clamp-3">
        {agent.bio}
      </p>

      {/* Rating */}
      <div className="flex items-center justify-center space-x-1 mb-6">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={16}
            className={i < Math.floor(agent.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}
          />
        ))}
        <span className="text-sm text-gray-600 ml-2">
          {agent.rating} ({agent.reviews} reviews)
        </span>
      </div>

      {/* Contact Info */}
      <div className="space-y-3 mb-6 pt-6 border-t border-gray-200">
        <a
          href={`tel:${agent.phone}`}
          className="flex items-center justify-center space-x-2 text-gray-700 hover:text-blue-600 transition-colors"
        >
          <Phone size={18} />
          <span>{agent.phone}</span>
        </a>
        <a
          href={`mailto:${agent.email}`}
          className="flex items-center justify-center space-x-2 text-gray-700 hover:text-blue-600 transition-colors break-all"
        >
          <Mail size={18} />
          <span className="text-sm">{agent.email}</span>
        </a>
      </div>

      {/* CTA Button */}
      <button className="btn-primary w-full">
        Contact Agent
      </button>
    </div>
  );
};

export default AgentCard;
