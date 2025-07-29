import React from "react";
import { mockProperties } from "../data/mockProperties";

const PropertyListing = () => {
  return (
    <div className="max-w-6xl mx-auto p-6 mt-8">
      <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">
        🏠 Property Listings
      </h2>
      <div className="grid md:grid-cols-3 gap-6">
        {mockProperties.map((property) => (
          <div key={property.parcelNumber} className="border shadow rounded overflow-hidden">
            <img
              src={property.image}
              alt={property.parcelNumber}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="font-semibold text-lg mb-1">{property.name}</h3>
              <p className="text-gray-500">{property.type} - {property.location}</p>
              <p className="text-sm text-gray-700">Parcel No: <span className="font-medium">{property.parcelNumber}</span></p>
              <p className="text-green-600 font-bold mt-2">
                KES {Number(property.price).toLocaleString()}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PropertyListing;
