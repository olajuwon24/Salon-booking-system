const { Op } = require('sequelize');
const sequelize = require('../config/db');
const Booking = require('../models/Booking');
const Service = require('../models/Service');
const Availability = require('../models/Availability');
const User = require('../models/User');



exports.createBooking = async (req, res) => {
  try {
    const { serviceId, startAt } = req.body;

    // 1. find the service
    const service = await Service.findByPk(serviceId);
    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }

    // 2. check the date
    const start = new Date(startAt);
    if (isNaN(start.getTime())) {
      return res.status(400).json({ message: 'startAt is not a valid date' });
    }
    if (start < new Date()) {
      return res.status(400).json({ message: 'Cannot book in the past' });
    }

    // 3. server calculates the end time
    const end = new Date(start.getTime() + service.durationMinutes * 60 * 1000);

    // 4. inside the stylist's working hours?
    const jsDay = start.getUTCDay();
    const day = jsDay === 0 ? 7 : jsDay;
    const startTime = start.toISOString().substring(11, 19);
    const endTime = end.toISOString().substring(11, 19);

    const slot = await Availability.findOne({
      where: { providerId: service.providerId, dayOfWeek: day },
    });

    if (
      !slot ||
      startTime < slot.startTime ||
      endTime > slot.endTime ||
      end.getUTCDate() !== start.getUTCDate()
    ) {
      return res.status(400).json({ message: 'Outside the stylist working hours' });
    }

    // 5. does it overlap another booking?
    const clash = await Booking.findOne({
      where: {
        providerId: service.providerId,
        status: { [Op.in]: ['pending', 'confirmed'] },
        startAt: { [Op.lt]: end },
        endAt: { [Op.gt]: start },
      },
    });
    if (clash) {
      return res.status(409).json({ message: 'Time slot already booked' });
    }

    const booking = await Booking.create({
      customerId: req.user.id,
      providerId: service.providerId,
      serviceId: service.id,
      startAt: start,
      endAt: end,
    });

    return res.status(201).json({ booking });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

exports.getBookings = async (req, res) => {
  try {
    let where = {};
    if (req.user.role === 'customer') where = { customerId: req.user.id };
    if (req.user.role === 'provider') where = { providerId: req.user.id };

    const bookings = await Booking.findAll({ where, order: [['startAt', 'ASC']] });
    return res.status(200).json({ bookings });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

exports.cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (req.user.role === 'customer') {
      if (booking.customerId !== req.user.id) {
        return res.status(403).json({ message: 'Not your booking' });
      }
      const twoHours = 2 * 60 * 60 * 1000;
      if (booking.startAt.getTime() - Date.now() < twoHours) {
        return res.status(403).json({ message: 'Too late to cancel' });
      }
    }

    if (booking.status === 'cancelled' || booking.status === 'completed') {
      return res.status(400).json({ message: 'Booking cannot be cancelled' });
    }

    booking.status = 'cancelled';
    await booking.save();
    return res.status(200).json({ booking });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const allowedChanges = {
  pending: ['confirmed', 'cancelled'],
  confirmed: ['completed', 'cancelled'],
  completed: [],
  cancelled: [],
};

exports.updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const booking = await Booking.findByPk(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // rule 6: only the assigned stylist (or an admin)
    if (req.user.role === 'provider' && booking.providerId !== req.user.id) {
      return res.status(403).json({ message: 'Not your booking' });
    }

    // rule 7: only valid changes
    if (!allowedChanges[booking.status] || !allowedChanges[booking.status].includes(status)) {
      return res.status(400).json({
        message: `Cannot change from ${booking.status} to ${status}`,
      });
    }

    booking.status = status;
    await booking.save();
    return res.status(200).json({ booking });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

exports.getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    const isOwner = booking.customerId === req.user.id;
    const isProvider = booking.providerId === req.user.id;
    if (req.user.role !== 'admin' && !isOwner && !isProvider) {
      return res.status(403).json({ message: 'Not allowed' });
    }

    return res.status(200).json({ booking });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};