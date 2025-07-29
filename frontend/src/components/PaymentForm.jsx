import React, { useState, useEffect } from "react";
import { useTransaction } from "../context/TransactionContext";
import { toast, ToastContainer } from "react-toastify";
import { io } from "socket.io-client";
import "react-toastify/dist/ReactToastify.css";

const socket = io("http://localhost:5000"); // ✅ Backend WebSocket URL

const PaymentForm = ({ parcelNumber }) => {
  const { setTransaction } = useTransaction();

  const [formData, setFormData] = useState({
    name: "",
    idNumber: "",
    phone: "",
    email: "",
    amount: "",
  });

  const [status, setStatus] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [transactionId, setTransactionId] = useState(null);

  useEffect(() => {
    socket.on("connect", () => {
      console.log("🔌 Connected to WebSocket:", socket.id);
    });

    socket.on("paymentSuccess", (data) => {
      console.log("📡 Received WebSocket paymentSuccess:", data);
      if (data.transactionId === transactionId) {
        toast.success(`✅ Payment Confirmed! Receipt: ${data.receipt}`);
        setTransaction((prev) => ({
          ...prev,
          status: "Paid",
          receipt: data.receipt,
        }));
        setStatus("✅ Payment successful!");
        setIsProcessing(false);
      }
    });

    return () => {
      socket.off("connect");
      socket.off("paymentSuccess");
    };
  }, [transactionId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("📡 Processing payment...");
    setIsProcessing(true);

    try {
    const res = await fetch("http://localhost:5000/api/payment", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    ...formData,
    landId: parcelNumber,
  }),
});

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Payment request failed");

      const txId = data.transactionId;
      setTransactionId(txId);

      // Show transaction ID as toast
      toast.info(`📋 Transaction ID: ${txId}`, {
        autoClose: false,
        position: "top-center",
      });

      setTransaction({
        ...formData,
        transactionId: txId,
        status: data.status || "Under Review",
      });

      setStatus("📲 STK Push sent to your phone. Awaiting confirmation...");

      // ⏱ Polling fallback in case WebSocket fails
      const interval = setInterval(async () => {
        try {
          const pollRes = await fetch(
            `http://localhost:5000/api/payment-status/${txId}`
          );
          const pollData = await pollRes.json();

          if (pollData.paymentStatus === "Paid") {
            clearInterval(interval);
            setTransaction((prev) => ({
              ...prev,
              status: "Paid",
              receipt: pollData.mpesaReceipt,
            }));
            setStatus("✅ Payment successful!");
            setIsProcessing(false);
          }
        } catch (pollErr) {
          console.error("Polling error:", pollErr.message);
        }
      }, 5000);
    } catch (err) {
      console.error("❌ Payment error:", err.message);
      setStatus(`❌ Error: ${err.message}`);
      setIsProcessing(false);
    }
  };

  return (
    <div className="mt-8">
      <h2 className="text-xl font-semibold mb-4 text-green-700">PROCEED TO PAYMENT</h2>
<div>
  <label className="block font-medium">Parcel Number</label>
  <input
    value={parcelNumber}
    readOnly
    className="w-full border px-3 py-2 rounded bg-gray-100"
  />
</div>

      <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
        {[ 
          { label: "Full Name", name: "name", type: "text" },
          { label: "ID Number", name: "idNumber", type: "text" },
          {
            label: "Phone Number (M-Pesa)",
            name: "phone",
            type: "tel",
            placeholder: "e.g. 2547XXXXXXXX",
          },
          { label: "Email Address", name: "email", type: "email" },
          {
            label: "Amount (KES)",
            name: "amount",
            type: "number",
            min: "1",
          },
        ].map(({ label, name, ...rest }) => (
          <div key={name}>
            <label className="block font-medium">{label}</label>
            <input
              name={name}
              value={formData[name]}
              onChange={handleChange}
              required
              disabled={isProcessing}
              className="w-full border px-3 py-2 rounded"
              {...rest}
            />
          </div>
        ))}

        <button
          type="submit"
          className={`bg-green-600 text-white px-6 py-2 rounded ${
            isProcessing ? "opacity-50 cursor-not-allowed" : "hover:bg-green-700"
          }`}
          disabled={isProcessing}
        >
          {isProcessing ? "Processing..." : "Pay Now"}
        </button>

        {status && (
          <p className="mt-3 text-sm text-blue-700 font-medium">{status}</p>
        )}
      </form>

      <ToastContainer />
    </div>
  );
};

export default PaymentForm;
