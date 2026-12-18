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