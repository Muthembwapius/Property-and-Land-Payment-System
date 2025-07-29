import React, { useState } from "react";

const TransactionStatus = () => {
  const [transactionId, setTransactionId] = useState("");
  const [transaction, setTransaction] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCheckStatus = async (e) => {
    e.preventDefault();
    setError("");
    setTransaction(null);
    setLoading(true);

    try {
      const res = await fetch(
        `http://localhost:5000/api/payment-status/${transactionId}`
      );

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Transaction not found.");
      } else {
        setTransaction(data);
      }
    } catch (err) {
      setError("❌ Error checking transaction. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded shadow mt-8">
      <h2 className="text-xl font-bold mb-4 text-center text-gray-800">
        🧾 Check Transaction Status
      </h2>

      <form onSubmit={handleCheckStatus} className="space-y-4">
        <input
          type="text"
          value={transactionId}
          onChange={(e) => setTransactionId(e.target.value)}
          placeholder="Enter Transaction ID"
          className="w-full border px-4 py-2 rounded"
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded"
        >
          {loading ? "Checking..." : "Check Status"}
        </button>
      </form>

      {transaction && (
        <div className="mt-6 bg-green-50 border border-green-300 p-4 rounded text-sm">
          <h3 className="font-semibold mb-2 text-green-700">✅ Transaction Found</h3>
          <ul className="space-y-1 text-gray-700">
            <li><strong>Transaction ID:</strong> {transaction.transactionId || transaction._id}</li>
            <li><strong>Name:</strong> {transaction.fullName || "—"}</li>
            <li><strong>ID Number:</strong> {transaction.nationalId || "—"}</li>
            <li><strong>Phone:</strong> {transaction.phoneNumber || "—"}</li>
            <li><strong>Email:</strong> {transaction.email || "—"}</li>
            <li><strong>Property ID:</strong> {transaction.landId || "—"}</li>
            <li><strong>Amount:</strong> KES {transaction.amount?.toLocaleString() || "—"}</li>
            <li><strong>Status:</strong> {transaction.paymentStatus || "—"}</li>
            <li><strong>M-Pesa Receipt:</strong> {transaction.mpesaReceipt || "Pending"}</li>
            <li>
              <strong>Date:</strong>{" "}
              {transaction.createdAt
                ? new Date(transaction.createdAt).toLocaleString()
                : "—"}
            </li>
          </ul>

          {/* Receipt download button */}
          <a
            href={`http://localhost:5000/api/purchases/${transaction.transactionId}/receipt`}
            className="mt-4 inline-block bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
            download
            target="_blank"
            rel="noopener noreferrer"
          >
            📥 Download Receipt
          </a>
        </div>
      )}

      {error && (
        <div className="mt-4 p-3 bg-red-100 text-red-800 rounded border border-red-300">
          {error}
        </div>
      )}
    </div>
  );
};

export default TransactionStatus;
