const {Router} = require('express');
const {userAuth, roleAuth} = require('../middleware/auth')
const {setAvailability} = require('../controllers/availabilityControllers')

const providerRouter = Router();

providerRouter.put('/providers/:id/availability', userAuth, roleAuth('admin', 'provider'), setAvailability)

module.exports = providerRouter