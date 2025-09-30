const express = require("express");
const router = express.Router();
const bookingController = require("../controllers/bookingController");

// API cho khách hàng
router.post("/", bookingController.createBooking);
router.delete("/:bookingId", bookingController.cancelBooking);

// API cho admin
router.get("/", bookingController.getBookings);
router.get("/byDate", bookingController.getBookingsByDate);

module.exports = router;
