const mongoose = require("mongoose");

module.exports = mongoose.model("User", {
  name: String,
  role: String,
  email: String,
  password: String
});