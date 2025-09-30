const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");

const bookingRoutes = require("./routes/bookingRoutes");

const app = express();
app.use(bodyParser.json());

// Kết nối MongoDB
//
mongoose.connect("mongodb+srv://trienchill:quangtrien123@cluster0.wfr13xv.mongodb.net/Sdn_Slot6")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// Routes
app.use("/bookings", bookingRoutes);

app.listen(3000, () => console.log("Server running on port 3000"));
