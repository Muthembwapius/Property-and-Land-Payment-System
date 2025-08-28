const express = require('express');
const cors = require('cors');
const axios = require('axios');
const mongoose = require('mongoose');
const nodemailer = require('nodemailer');
const http = require("http");
const { Server } = require("socket.io");
const PDFDocument = require('pdfkit');
const fs = require('fs');
const dotenv = require('dotenv');
dotenv.config();

console.log("🔍 ENV CHECK:");
console.log("Shortcode:", process.env.MPESA_SHORTCODE);
console.log("Passkey:", process.env.MPESA_PASSKEY ? "✔ Loaded" : "❌ MISSING");
console.log("Consumer Key:", process.env.MPESA_CONSUMER_KEY ? "✔ Loaded" : "❌ MISSING");
console.log("Consumer Secret:", process.env.MPESA_CONSUMER_SECRET ? "✔ Loaded" : "❌ MISSING");
console.log("Callback URL:", process.env.CALLBACK_URL);
console.log("Email User:", process.env.EMAIL_USER);
console.log("Email Pass:", process.env.EMAIL_PASS ? "✔ Loaded" : "❌ MISSING");

const app = express();
app.use(express.json({
  verify: (req, res, buf) => {
    req.rawBody = buf.toString(); // Capture raw body if needed for logging
  }
}));
app.use(cors({
  origin: ["http://localhost:3000", "http://localhost:5173"],
  methods: ["GET", "POST", "PATCH", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true
}));
const authRoutes = require("./routes/auth");
app.use("/api/auth", authRoutes);

const path = require('path');
app.use('/static', express.static(path.join(__dirname, 'static')));


// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("✅ MongoDB connected"))
  .catch(err => {
    console.error("❌ MongoDB connection error:", err);
    process.exit(1);
  });

// Schema
const purchaseSchema = new mongoose.Schema({
  fullName: String,
  nationalId: String,
  phoneNumber: String,
  email: String,
  landId: String,
  amount: Number,
  paymentStatus: { type: String, default: "Under Review" },
  mpesaReceipt: String,
  checkoutRequestID: String,
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
}, { timestamps: true });

const Purchase = mongoose.model('Purchase', purchaseSchema);

// Email setup
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendEmail = async (to, receipt, amount, transactionId, tx) => {
  // Generate the HTML content
  const htmlContent = `
    <html>
      <head><title>Land Purchase Receipt</title></head>
      <body>
        <h2>Land Purchase Receipt</h2>
        <p><strong>Transaction ID:</strong> ${transactionId}</p>
        <p><strong>Full Name:</strong> ${tx.fullName}</p>
        <p><strong>ID Number:</strong> ${tx.nationalId}</p>
        <p><strong>Phone:</strong> ${tx.phoneNumber}</p>
        <p><strong>Email:</strong> ${tx.email}</p>
        <p><strong>Land ID:</strong> ${tx.landId}</p>
        <p><strong>Amount:</strong> KES ${tx.amount}</p>
        <p><strong>Mpesa Receipt:</strong> ${receipt || 'Pending'}</p>
        <p><strong>Date:</strong> ${new Date(tx.createdAt).toLocaleString()}</p>
      </body>
    </html>
  `;

  // Convert HTML to buffer for attachment
  const buffer = Buffer.from(htmlContent, 'utf-8');

  await transporter.sendMail({
    from: `"Land Payments" <${process.env.EMAIL_USER}>`,
    to,
    subject: "Payment Confirmation",
    html: `
      <h2>✅ Payment Confirmation</h2>
      <p>Thank you for your payment. Your receipt is attached.</p>
      <p>You can use the Transaction ID below to track your payment.</p>
      <p><strong>Transaction ID:</strong> ${transactionId}</p>
    `,
    attachments: [
      {
        filename: `Receipt-${transactionId}.html`,
        content: buffer,
        contentType: 'text/html'
      }
    ]
  });
};

// Default route
app.get('/', (_, res) => res.send('Backend is running...'));

// User initiates payment (frontend)
const { requireAuth } = require("./middleware/auth");

app.post('/api/payment', async (req, res) => {
   console.log("📥 Received POST /api/payment");
   
  const { name, idNumber, phone, email, amount, landId } = req.body;

  try {
    const tx = await new Purchase({
      fullName: name,
      nationalId: idNumber,
      phoneNumber: phone,
      email,
      amount,
      landId,
    }).save();

    const stkRes = await initiateSTKPush(phone, amount, tx._id);
    console.log("🔁 STK Push Response:", stkRes);

    await Purchase.findByIdAndUpdate(tx._id, {
      checkoutRequestID: stkRes.CheckoutRequestID,
    });
    // Notify the user
if (users[tx._id]) {
  io.to(users[tx._id]).emit("notification", {
    message: `Your payment with Transaction ID: ${tx._id} has been initiated.`,
    type: "payment",
  });
}

// Notify all admins
admins.forEach((adminSocketId) => {
  io.to(adminSocketId).emit("notification", {
    message: `${name} initiated a payment for parcel ${landId} (Transaction ID: ${tx._id})`,
    type: "admin",
  });
});


    res.status(201).json({
      message: 'STK push sent to phone',
      transactionId: tx._id,
      status: 'Under Review',
    });
  } catch (err) {
    // Log full error here:
    console.error("❌ Error initiating payment:", err);
    res.status(500).json({ error: 'Payment failed', details: err.message });
  }
});

// ✅ Manual test route for STK push
app.post('/api/mpesa/stk-push', async (req, res) => {
  console.log("📲 STK Push Route Hit"); // ✅ This should show when request hits

  const { phone, amount } = req.body;

  if (!phone || !amount) {
    console.log("❌ Missing phone or amount");
    return res.status(400).json({ error: "Phone and amount are required" });
  }

  try {
    const fakeTxId = 'manual-' + Date.now(); // dummy ID for logging
    const stkRes = await initiateSTKPush(phone, amount, fakeTxId);

    console.log("📲 Manual STK Push Triggered:", stkRes);
    res.status(200).json({
      message: 'STK push sent to phone',
      response: stkRes
    });
  } catch (err) {
    console.error("❌ STK Push Failed:", err.response?.data || err.message); // This will show real issue
    res.status(500).json({ error: 'STK push failed' });
  }
});

// Check payment status
app.get('/api/payment-status/:id', async (req, res) => {
  try {
    const tx = await Purchase.findById(req.params.id);
    if (!tx) return res.status(404).json({ error: 'Transaction not found' });

    res.json({
      fullName: tx.fullName,
      nationalId: tx.nationalId,
      phoneNumber: tx.phoneNumber,
      email: tx.email,
      amount: tx.amount,
      landId: tx.landId,
      paymentStatus: tx.paymentStatus,
      mpesaReceipt: tx.mpesaReceipt,
      transactionId: tx._id,
      createdAt: tx.createdAt
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch status' });
  }
});

// PATCH /api/purchases/:id/status
app.patch('/api/purchases/:id/status', async (req, res) => {
  const { status } = req.body;
  if (!status) return res.status(400).json({ error: "Status is required" });

  try {
    const updated = await Purchase.findByIdAndUpdate(
      req.params.id,
      { paymentStatus: status },
      { new: true }
    );

    if (!updated) return res.status(404).json({ error: "Transaction not found" });

    const io = req.app.get("io");
    if (io) {
      io.emit("paymentStatusUpdate", {
        transactionId: updated._id,
        status: updated.paymentStatus,
      });
    }

    res.json({ message: "Status updated", updated });
  } catch (err) {
    console.error("❌ Error updating status:", err.message);
    res.status(500).json({ error: "Failed to update status" });
  }
});
    // receipt
app.get('/api/purchases/:id/receipt', async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: "Invalid transaction ID" });
  }

  try {
    const purchase = await Purchase.findById(id);
    if (!purchase) {
      return res.status(404).json({ error: "Transaction not found" });
    }

    // Build the receipt HTML
    const html = `
      <html>
        <head><title>Receipt</title></head>
        <body>
          <h2>Property Purchase Receipt</h2>
          <p><strong>Transaction ID:</strong> ${purchase._id}</p>
          <p><strong>Name:</strong> ${purchase.fullName}</p>
          <p><strong>ID Number:</strong> ${purchase.nationalId}</p>
          <p><strong>Phone:</strong> ${purchase.phoneNumber}</p>
          <p><strong>Email:</strong> ${purchase.email}</p>
          <p><strong>Property ID:</strong> ${purchase.landId}</p>
          <p><strong>Amount:</strong> KES ${purchase.amount}</p>
          <p><strong>M-Pesa Receipt:</strong> ${purchase.mpesaReceipt || "Pending"}</p>
          <p><strong>Date:</strong> ${new Date(purchase.createdAt).toLocaleString()}</p>
        </body>
      </html>
    `;

    res.setHeader('Content-Type', 'text/html');
    res.send(html);
  } catch (err) {
    console.error("❌ Error generating receipt:", err.message);
    res.status(500).json({ error: "Server error" });
  }
});

app.post('/api/purchases/:id/resend-receipt', async (req, res) => {
  try {
    const purchase = await Purchase.findById(req.params.id);

    if (!purchase) return res.status(404).json({ error: "Purchase not found" });
    if (!purchase.email) return res.status(400).json({ error: "No email found for this purchase" });
    if (!purchase.mpesaReceipt) return res.status(400).json({ error: "Cannot resend receipt – no receipt number" });

    await sendEmail(purchase.email, purchase.mpesaReceipt, purchase.amount, purchase._id);
    res.json({ message: "Receipt email resent successfully" });
  } catch (err) {
    console.error("❌ Failed to resend receipt:", err.message);
    res.status(500).json({ error: "Failed to resend receipt" });
  }
});

// View all purchases
app.get('/api/purchases', async (_, res) => {
  try {
    const list = await Purchase.find().sort({ createdAt: -1 });
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch purchases' });
  }
});

// STK Push logic
async function initiateSTKPush(phone, amount, txId) {
  const {
    MPESA_SHORTCODE,
    MPESA_PASSKEY,
    MPESA_CONSUMER_KEY,
    MPESA_CONSUMER_SECRET,
    CALLBACK_URL
  } = process.env;

  const timestamp = new Date().toISOString().replace(/[-T:\.Z]/g, '').slice(0, 14);
  const password = Buffer.from(`${MPESA_SHORTCODE}${MPESA_PASSKEY}${timestamp}`).toString('base64');
  const auth = Buffer.from(`${MPESA_CONSUMER_KEY}:${MPESA_CONSUMER_SECRET}`).toString('base64');

  console.log("🔐 Getting access token...");

  const tokenRes = await axios.get(
    'https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials',
    { headers: { Authorization: `Basic ${auth}` } }
  );

  const accessToken = tokenRes.data.access_token;
  console.log("✅ Access token received:", accessToken);

  const payload = {
    BusinessShortCode: MPESA_SHORTCODE,
    Password: password,
    Timestamp: timestamp,
    TransactionType: "CustomerPayBillOnline",
    Amount: parseFloat(amount),
    PartyA: phone,
    PartyB: MPESA_SHORTCODE,
    PhoneNumber: phone,
    CallBackURL: CALLBACK_URL,
    AccountReference: "Property",
    TransactionDesc: `Transaction for ${txId}`
  };

  console.log("📤 Sending STK Push Payload:", JSON.stringify(payload, null, 2));

  try {
    const res = await axios.post(
      'https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest',
      payload,
      { headers: { Authorization: `Bearer ${accessToken}` } }
    );

    console.log("✅ STK Push API Success:", res.data);
    return res.data;
  } catch (err) {
    console.error("❌ STK Push Failed:", err.response?.data || err.message);
    throw new Error('STK push failed');
  }
}

// STK Callback
app.post('/api/mpesa/callback', async (req, res) => {
  console.log("📥 M-Pesa callback received");

  try {
    const data = req.body?.Body?.stkCallback;
    if (!data) {
      console.log("❌ No stkCallback:", req.body);
      return res.status(400).json({ error: 'Invalid callback format' });
    }

    const checkoutRequestID = data.CheckoutRequestID;
    const resultCode = data.ResultCode;
    const metadataItems = data.CallbackMetadata?.Item || [];

    if (resultCode !== 0) {
      console.log("❌ Payment not successful:", data.ResultDesc);
      return res.status(200).json({ message: 'Ignored failed STK push' });
    }

    const receipt = metadataItems.find(i => i.Name === "MpesaReceiptNumber")?.Value;
    const amount = metadataItems.find(i => i.Name === "Amount")?.Value;

    if (!checkoutRequestID || !receipt || !amount) {
      console.log("⚠️ Incomplete metadata:", metadataItems);
      return res.status(200).json({ message: 'Missing data, ignored' });
    }

    const updated = await Purchase.findOneAndUpdate(
      { checkoutRequestID },
      {
        paymentStatus: 'Paid',
        mpesaReceipt: receipt,
        amount: parseFloat(amount),
      },
      { new: true }
    );

    if (updated?.email) {
       console.log("📧 Sending email to:", updated.email);
  await sendEmail(updated.email, receipt, amount, updated._id, updated);
}

// Emit WebSocket event for payment success
const io = req.app.get("io"); // Access Socket.IO instance
if (io && updated) {
  // Notify user
if (users[updated.userId]) {
  io.to(users[updated.userId]).emit("notification", {
    message: `Your payment ${updated._id} is now Paid. Receipt: ${receipt}`,
    type: "status",
  });
}

// Notify admins
admins.forEach((adminSocketId) => {
  io.to(adminSocketId).emit("notification", {
    message: `${updated.fullName} completed payment for parcel ${updated.landId} (Transaction ID: ${updated._id})`,
    type: "admin",
  });
});

  console.log("📡 WebSocket paymentSuccess emitted");
}

    console.log(`✅ Payment recorded for ${receipt}`);
    res.status(200).json({ message: 'Callback processed' });
  } catch (err) {
    console.error("❌ Callback error:", err.message);
    res.status(500).json({ error: 'Callback failed' });
  }
});

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: ['http://localhost:3000', 'http://localhost:5173'],
  methods: ['GET', 'POST', 'PATCH'],
  }
});

const users = {};  // userId -> socket.id
const admins = []; // array of admin socket IDs

io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);

  // Listen for registration
  socket.on("register", ({ userType, userId }) => {
    if (userType === "user") users[userId] = socket.id;
    if (userType === "admin") admins.push(socket.id);
    console.log(`Registered ${userType}: ${userId || socket.id}`);
  });

  // Cleanup on disconnect
  socket.on("disconnect", () => {
    for (const uid in users) {
      if (users[uid] === socket.id) delete users[uid];
    }
    const index = admins.indexOf(socket.id);
    if (index > -1) admins.splice(index, 1);
    console.log("Client disconnected:", socket.id);
  });
});

app.set("io", io);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server listening on http://localhost:${PORT}`);


  // Delay route listing slightly to ensure all are registered
  setTimeout(() => {
    if (app._router && app._router.stack) {
      console.log('\n📌 Registered routes:');
      app._router.stack.forEach(r => {
        if (r.route && r.route.path) {
          const method = Object.keys(r.route.methods)[0].toUpperCase();
          console.log(`➡️  ${method} ${r.route.path}`);
        }
      });
    } else {
      console.log('⚠️  No routes registered or app._router not ready.');
    }
  }, 200);
});
