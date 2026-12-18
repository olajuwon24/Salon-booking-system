const {Router} = require('express');
const {userAuth, roleAuth} = require('../middleware/auth')
const {setAvailability, getSlots} = require('../controllers/availabilityControllers');


const providerRouter = Router();

providerRouter.put('/providers/:id/availability', userAuth, roleAuth('admin', 'provider'), setAvailability)

providerRouter.get('/providers/:id/slots', userAuth, getSlots);

module.exports = providerRouter