import React from "react";
import { Loader } from "lucide-react";

export const LoadingSpinner = () => {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <Loader className="animate-spin text-blue-600 mx-auto mb-4" size={48} />
        <p className="text-gray-600 text-lg font-semibold">Loading...</p>
      </div>
    </div>
  );
};

export const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center max-w-md">
        <div className="text-red-500 text-6xl mb-4">⚠️</div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Something went wrong</h2>
        <p className="text-gray-600 mb-6">{message}</p>
        {onRetry && (
          <button onClick={onRetry} className="btn-primary">
            Try Again
          </button>
        )}
      </div>
    </div>
  );
};

export const EmptyState = ({ title, description, icon: Icon, action, actionLabel }) => {
  return (
    <div className="min-h-96 flex items-center justify-center">
      <div className="text-center max-w-md">
        {Icon && <Icon className="text-gray-300 mx-auto mb-4" size={64} />}
        <h3 className="text-2xl font-bold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600 mb-6">{description}</p>
        {action && (
          <button onClick={action} className="btn-primary">
            {actionLabel}
          </button>
        )}
      </div>
    </div>
  );
};
