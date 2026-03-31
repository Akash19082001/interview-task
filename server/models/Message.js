const mongoose = require("mongoose");

module.exports = mongoose.model("Message", {
  fromUserId: mongoose.Schema.Types.ObjectId,
  toUserId: mongoose.Schema.Types.ObjectId,
  contentEncrypted: String,
  createdAt: { type: Date, default: Date.now }
});