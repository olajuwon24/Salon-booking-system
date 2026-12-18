const {Router} = require('express');
const {userAuth, roleAuth} = require('../middleware/auth')
const {setAvailability, getSlots} = require('../controllers/availabilityControllers');
const validate = require('../middleware/validate');
const { availabilitySchema } = require('../validators/schemas');


const providerRouter = Router();

providerRouter.put('/providers/:id/availability', userAuth, roleAuth('admin', 'provider'), validate(availabilitySchema),setAvailability)

providerRouter.get('/providers/:id/slots', userAuth, getSlots);

module.exports = providerRouter