const {userAuth, roleAuth} = require('../middleware/auth');
const {getServices, createService, deleteService, updateService} = require('../controllers/serviceControllers');
const {Router} = require('express');
const serviceRouter = Router();

serviceRouter.get('/services', userAuth, getServices);
serviceRouter.post('/services', userAuth, roleAuth('admin', 'provider'), createService);

serviceRouter.patch('/services/:id', userAuth, roleAuth('admin', 'provider'), updateService);
serviceRouter.delete('/services/:id', userAuth, roleAuth('admin', 'provider'), deleteService);

module.exports = serviceRouter