const Availability = require('../models/Availability')
const { Op } = require('sequelize');
const Booking = require('../models/Booking');

exports.setAvailability = async(req, res)=>{
    try {
        const providerId = req.params.id;

        const {dayOfWeek, startTime, endTime } = req.body

        if(req.user.role === 'provider' && req.user.id !== providerId){
            return res.status(403).json({message: 'Not allowed'})

        }

        if(dayOfWeek < 1 || dayOfWeek > 7){
            return res.status(400).json({message: 'Day of the week must be 1 to 7'})
        }

        if (startTime>=endTime){
            return res.status(400).json({message: 'start time must be before end time'})

        }

        let slot = await Availability.findOne({where: {providerId, dayOfWeek}})

        if(slot){
            slot.startTime = startTime
            slot.endTime = endTime

            await slot.save()
        } else{
            slot = await Availability.create({providerId, dayOfWeek, startTime, endTime})
        }

        return res.status(200).json({providerId, dayOfWeek, startTime, endTime})


    } catch (error) {
        return res.status(500).json({message: error.message})        
    }


}


exports.getSlots = async (req, res) => {
  try {
    const providerId = req.params.id;
    const { date } = req.query;

    if (!/^\d{4}-\d{2}-\d{2}$/.test(date || '')) {
      return res.status(400).json({ message: 'date must be YYYY-MM-DD' });
    }

    const jsDay = new Date(`${date}T00:00:00Z`).getUTCDay();
    const day = jsDay === 0 ? 7 : jsDay;

    const slot = await Availability.findOne({ where: { providerId, dayOfWeek: day } });
    if (!slot) {
      return res.status(200).json({ date, freeSlots: [] });
    }

    const open = new Date(`${date}T${slot.startTime}Z`);
    const close = new Date(`${date}T${slot.endTime}Z`);

    const bookings = await Booking.findAll({
      where: {
        providerId,
        status: { [Op.in]: ['pending', 'confirmed'] },
        startAt: { [Op.lt]: close },
        endAt: { [Op.gt]: open },
      },
      order: [['startAt', 'ASC']],
    });

    const freeSlots = [];
    let cursor = open;
    for (const b of bookings) {
      if (b.startAt > cursor) {
        freeSlots.push({ from: cursor, to: b.startAt });
      }
      if (b.endAt > cursor) cursor = b.endAt;
    }
    if (cursor < close) {
      freeSlots.push({ from: cursor, to: close });
    }

    return res.status(200).json({ date, freeSlots });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};