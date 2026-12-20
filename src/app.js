const express = require('express');
require('./models/associations');

const app = express();
app.use(express.json());

app.use(require('./routes/authRoutes'));
app.use(require('./routes/serviceRoute'));
app.use(require('./routes/providerRoutes'));
app.use(require('./routes/bookingRoutes'));

module.exports = app;