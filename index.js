const express = require('express');
require('dotenv').config();
const sequelize = require('./src/config/db');
const {User, Service, Booking, Availability} = require('./src/models/associations');
const router = require('./src/routes/authRoutes');
const serviceRouter = require('./src/routes/serviceRoute');
const availabilityRouter = require('./src/routes/availabilityRoutes');
const providerRouter = require('./src/routes/providerRoutes');
const bookingRouter = require('./src/routes/bookingRoutes');
const app = express();

app.use(express.json());
app.use(router);
app.use(serviceRouter);
app.use(availabilityRouter);
app.use(providerRouter);
app.use(bookingRouter)


const startServer = async()=>{
    try {
        await sequelize.authenticate();


        app.listen(process.env.PORT, ()=>{
            console.log(`Server is now active on port: ${process.env.PORT}`)
        })

    } catch (error) {

        console.log('Something went wrong: ', error.message)
        process.exit(1)
    }
}

startServer()