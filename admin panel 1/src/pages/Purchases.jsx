import { useEffect, useState } from "react";
import axios from "axios";

const Purchases = () => {
  const [purchases, setPurchases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [statusChanges, setStatusChanges] = useState({});

  useEffect(() => {
    const fetchPurchases = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/purchases");
        setPurchases(res.data);
        console.log("✅ Fetched purchases:", res.data);
      } catch (err) {
        console.error("❌ Error fetching purchases:", err.message);
        setError("⚠️ Could not load purchases. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchPurchases();
  }, []);

  const handleStatusChange = (id, newStatus) => {
    setStatusChanges((prev) => ({
      ...prev,
      [id]: newStatus,
    }));
  };

  const updateStatus = async (id) => {
    const newStatus = statusChanges[id];
    if (!newStatus) return;

    try {
      console.log("Sending status update for:", id, "new status:", newStatus);
      await axios.patch(`http://localhost:5000/api/purchases/${id}/status`, {
        status: newStatus,
      });

      setPurchases((prev) =>
        prev.map((p) => (p._id === id ? { ...p, paymentStatus: newStatus } : p))
      );
      alert("✅ Status updated");
    } catch (err) {
      console.error("❌ Error updating status:", err.message);
      alert("❌ Failed to update status");
    }
  };

  const resendReceipt = async (id) => {
    try {
      await axios.post(`http://localhost:5000/api/purchases/${id}/resend-receipt`);
      alert("📧 Receipt resent successfully");
    } catch (err) {
      console.error("❌ Failed to resend receipt:", err.message);
      alert("❌ Could not resend receipt");
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">All Purchases</h2>

      {loading && <p className="text-gray-600">Loading purchases...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {!loading && purchases.length === 0 && (
        <p className="text-gray-500">No purchases found.</p>
      )}

      {!loading && purchases.length > 0 && (
        <div className="overflow-x-auto border rounded-md">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-100 text-left">
              <tr>
                <th className="px-4 py-2 border">Parcel Number</th> 
                <th className="px-4 py-2 border">Full Name</th>
                <th className="px-4 py-2 border">ID Number</th>
                <th className="px-4 py-2 border">Email</th>
                <th className="px-4 py-2 border">Phone</th>
                <th className="px-4 py-2 border">Amount (KES)</th>
                <th className="px-4 py-2 border">Status</th>
                <th className="px-4 py-2 border">Transaction ID</th>
                <th className="px-4 py-2 border">Date</th>
                <th className="px-4 py-2 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {purchases.map((p) => (
                <tr key={p._id}>
                  <td className="px-4 py-2 border">{p.landId || "—"}</td>
                  <td className="px-4 py-2 border">{p.fullName}</td>
                  <td className="px-4 py-2 border">{p.nationalId}</td>
                  <td className="px-4 py-2 border">{p.email || "—"}</td>
                  <td className="px-4 py-2 border">{p.phoneNumber}</td>
                  <td className="px-4 py-2 border">{p.amount?.toLocaleString() || "—"}</td>

                  <td className="px-4 py-2 border">
                    <select
                      value={statusChanges[p._id] || p.paymentStatus}
                      onChange={(e) => handleStatusChange(p._id, e.target.value)}
                      className="border rounded px-2 py-1"
                    >
                      <option value="Under Review">Under Review</option>
                      <option value="Reviewed">Reviewed</option>
                      <option value="Complete">Complete</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                  </td>

                  <td className="px-4 py-2 border text-xs break-all">{p._id}</td>
                  <td className="px-4 py-2 border text-xs">
                    {new Date(p.createdAt).toLocaleDateString()}<br />
                    <span className="text-gray-500 text-xs">
                      {new Date(p.createdAt).toLocaleTimeString()}
                    </span>
                  </td>

                  <td className="px-4 py-2 border space-y-2">
                    <button
                      onClick={() => updateStatus(p._id)}
                      className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
                    >
                      Update
                    </button>
                    {p.paymentStatus === "Complete" && (
                      <button
                        onClick={() => resendReceipt(p._id)}
                        className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                      >
                        Send Receipt Again
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Purchases;
