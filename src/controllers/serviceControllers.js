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