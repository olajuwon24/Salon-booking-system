const { Router } = require("express");
const { userAuth, roleAuth } = require("../middleware/auth");
const { createBooking } = require("../controllers/bookingController");


const bookingRouter = Router();

bookingRouter.post('/bookings', userAuth, roleAuth('customer'), createBooking)

module.exports = bookingRouter