const Availability = require('../models/Availability')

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