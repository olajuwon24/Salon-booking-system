const express = require('express');
require('dotenv').config();
const sequelize = require('./src/config/db');
const {User, Service, Booking, Availability} = require('./src/models/associations')
const app = express();

app.use(express.json())


const startServer = async()=>{
    try {
        await sequelize.authenticate();


        app.listen(process.env.PORT, ()=>{
            console.log('Server is now active on port:', process.env.DB_PORT)
        })

    } catch (error) {

        console.log('Something went wrong: ', error.message)
        process.exit(1)
    }
}

startServer()