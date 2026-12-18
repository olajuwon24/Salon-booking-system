const {userAuth, roleAuth} = require('../middleware/auth');
const {getServices, createService} = require('../controllers/serviceControllers');
const {Router} = require('express');
const serviceRouter = Router();

serviceRouter.get('/services', userAuth, getServices);
serviceRouter.post('/services', userAuth, roleAuth('admin', 'provider'), createService);

module.exports = serviceRouter