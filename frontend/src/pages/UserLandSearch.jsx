import React, { useState } from "react";
import PaymentForm from "../components/PaymentForm";
import { mockProperties } from "../data/mockProperties";

const UserLandSearch = () => {
  const [parcelNumber, setParcelNumber] = useState("");
  const [land, setLand] = useState(null);

  const handleSearch = (e) => {
    e.preventDefault();
    const foundLand = mockProperties.find((p) => p.parcelNumber === parcelNumber);
    setLand(foundLand || null);
  };

  return (
    <div className="p-4 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Search Property Number</h1>

      <form onSubmit={handleSearch} className="flex space-x-2 mb-4">
        <input
          type="text"
          value={parcelNumber}
          onChange={(e) => setParcelNumber(e.target.value)}
          placeholder="Enter Parcel Number"
          className="flex-1 border p-2"
        />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
          Search
        </button>
      </form>

      {land ? (
        <div className="border p-4 rounded bg-white">
          <h2 className="text-xl font-semibold mb-2">Property Details</h2>
          <p><strong>Name:</strong> {land.name}</p>
          <p><strong>Location:</strong> {land.location}</p>
          <p><strong>Size:</strong> {land.size}</p>
          <p><strong>Price:</strong> KES {land.price}</p>
          <p><strong>Owner:</strong> {land.owner}</p>

          <PaymentForm parcelNumber={land.parcelNumber} />
        </div>
      ) : (
        parcelNumber && <p className="text-red-600">No land found with that parcel number.</p>
      )}
    </div>
  );
};

export default UserLandSearch;
