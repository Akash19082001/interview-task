const mongoose = require("mongoose");

module.exports = mongoose.model("Payment", {
  userId: mongoose.Schema.Types.ObjectId,
  amount: Number,
  paymentMethod: String,
  transactionId: String,
  createdAt: { type: Date, default: Date.now }
});