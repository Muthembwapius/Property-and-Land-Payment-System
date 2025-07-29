// db.js
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/land_payment_app', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB Connected ✅');
  } catch (err) {
    console.error('MongoDB connection error ❌:', err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
