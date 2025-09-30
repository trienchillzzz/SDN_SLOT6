const Booking = require("../models/bookingModel");
const Room = require("../models/roomModel");

// Tạo đơn đặt phòng
exports.createBooking = async (req, res) => {
  try {
    const { customerId, roomId, checkInDate, checkOutDate } = req.body;

    // Kiểm tra phòng còn trống
    const existingBooking = await Booking.findOne({
      roomId,
      status: { $ne: "cancelled" },
      $or: [
        { checkInDate: { $lt: new Date(checkOutDate), $gte: new Date(checkInDate) } },
        { checkOutDate: { $gt: new Date(checkInDate), $lte: new Date(checkOutDate) } }
      ]
    });

    if (existingBooking) {
      return res.status(400).json({ message: "Phòng đã có người đặt trong khoảng này." });
    }

    const booking = new Booking({ customerId, roomId, checkInDate, checkOutDate });
    await booking.save();
    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Hủy đặt phòng
exports.cancelBooking = async (req, res) => {
  try {
    const { bookingId } = req.params;
    const booking = await Booking.findById(bookingId);

    if (!booking) return res.status(404).json({ message: "Không tìm thấy đơn đặt phòng" });
    if (new Date() >= booking.checkInDate) {
      return res.status(400).json({ message: "Không thể hủy khi đã đến ngày check-in" });
    }

    booking.status = "cancelled";
    await booking.save();
    res.json({ message: "Đã hủy đặt phòng", booking });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Admin xem danh sách đặt phòng (phân trang)
exports.getBookings = async (req, res) => {
  try {
    const { page = 1, limit = 5 } = req.query;
    const bookings = await Booking.find()
      .skip((page - 1) * limit)
      .limit(parseInt(limit));
      
    if (bookings.length === 0) {
      return res.status(404).json({ message: "Không có đơn đặt phòng nào." });
    }

    res.json(bookings);
  } catch (error) {
    console.log("lỗi là : ", error  )
    res.status(500).json({ error: error.message });
  }
};

// Admin tìm theo ngày
exports.getBookingsByDate = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    if (new Date(startDate) >= new Date(endDate)) {
      return res.status(400).json({ message: "Ngày check-in phải nhỏ hơn check-out" });
    }

    const bookings = await Booking.find({
      checkInDate: { $gte: new Date(startDate) },
      checkOutDate: { $lte: new Date(endDate) }
    });

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
