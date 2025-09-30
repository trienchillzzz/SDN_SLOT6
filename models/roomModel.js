const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema({
  roomNumber: String,
  type: String, 
  price: Number,
  isAvailable: { type: Boolean, default: true }
});

module.exports = mongoose.model("Room", roomSchema);
