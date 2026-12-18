const {Router} = require('express');
const {userAuth, roleAuth} = require('../middleware/auth');
const {setAvailability} = require('../controllers/availabilityControllers')
const availabilityRouter = Router();


availabilityRouter.post('/setavailability', userAuth, roleAuth, setAvailability);


module.exports = availabilityRouter;
