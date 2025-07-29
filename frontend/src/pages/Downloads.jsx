import React from "react";

const Downloads = () => {
  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow rounded mt-8">
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">📁 Downloads</h2>

      <ul className="space-y-4">
        <li className="flex justify-between items-center border p-4 rounded">
          <span>📄 Privacy Policy</span>
          <a
            href="http://localhost:5000/static/privacy-policy.pdf"
            download
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Download
          </a>
        </li>

        <li className="flex justify-between items-center border p-4 rounded">
          <span>📄 Terms & Conditions</span>
          <a
            href="http://localhost:5000/static/terms-and-conditions.pdf"
            download
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Download
          </a>
        </li>

        {/* You can add more static files here */}
      </ul>
    </div>
  );
};

export default Downloads;
