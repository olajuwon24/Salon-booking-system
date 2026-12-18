const Service = require("../models/Service")


exports.getServices = async (req, res)=>{
    try {
        const services = await Service.findAll();
        return res.status(200).json({services})
    } catch (error) {
        return res.status(500).json({message: error.message})
    }
};

exports.createService = async (req, res)=>{
    try {
        const {body: {name, durationMinutes, price}} = req;

        let providerId;

         if (req.user.role === 'provider') {
            
            providerId = req.user.id 
        }else{
            providerId = req.body.providerId
        }

        if(!providerId){
            return res.status(400).json({message: 'Provider id required'})
        }

        const newService = {name, durationMinutes, price, providerId};

        const service = await Service.create(newService);

        return res.status(201).json({service})

    } catch (error) {
        return res.status(500).json({message: error.message})
    }
}

exports.updateService = async (req, res) => {
  try {
    const service = await Service.findByPk(req.params.id);
    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }
    if (req.user.role === 'provider' && service.providerId !== req.user.id) {
      return res.status(403).json({ message: 'Not your service' });
    }

    const { name, durationMinutes, price } = req.body;
    if (name !== undefined) service.name = name;
    if (durationMinutes !== undefined) service.durationMinutes = durationMinutes;
    if (price !== undefined) service.price = price;

    await service.save();
    return res.status(200).json({ service });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

exports.deleteService = async (req, res) => {
  try {
    const service = await Service.findByPk(req.params.id);
    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }
    if (req.user.role === 'provider' && service.providerId !== req.user.id) {
      return res.status(403).json({ message: 'Not your service' });
    }

    await service.destroy();
    return res.status(200).json({ message: 'Service deleted' });
  } catch (error) {
    if (error.name === 'SequelizeForeignKeyConstraintError') {
      return res.status(409).json({ message: 'Service has bookings and cannot be deleted' });
    }
    return res.status(500).json({ message: error.message });
  }
};

