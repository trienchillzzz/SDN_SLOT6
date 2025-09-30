const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  customerId: { type: String, required: true },
  roomId: { type: String, required: true },
  checkInDate: { type: Date, required: true },
  checkOutDate: { type: Date, required: true },
  status: { type: String, enum: ["pending", "confirmed", "cancelled"], default: "pending" }
});

module.exports = mongoose.model("Bookings", bookingSchema);
