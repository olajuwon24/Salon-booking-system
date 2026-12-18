const { Router } = require("express");
const { userAuth, roleAuth } = require("../middleware/auth");
const { createBooking, cancelBooking, getBookings, updateBookingStatus } = require("../controllers/bookingController");
const validate  = require("../middleware/validate");
const { createBookingSchema, statusSchema } = require("../validators/schemas");


const bookingRouter = Router();

bookingRouter.post('/bookings', userAuth, roleAuth('customer'),validate(createBookingSchema), createBooking)
bookingRouter.get('/bookings', userAuth, getBookings);
bookingRouter.delete('/bookings/:id', userAuth, roleAuth('customer', 'admin'), cancelBooking);

bookingRouter.get('/bookings/:id', userAuth, getBookings);
bookingRouter.patch('/bookings/:id/status', userAuth, roleAuth('provider', 'admin'), validate(statusSchema),updateBookingStatus);

module.exports = bookingRouter