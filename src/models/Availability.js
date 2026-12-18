const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const User = require("./User");


const Availability = sequelize.define('Availability',{
    id:{
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    providerId:{
        type: DataTypes.UUID,
        references:{
            model: 'User',
            key: 'id'
        },
        allowNull: false
    },
    dayOfWeek:{
        type: DataTypes.SMALLINT(),
        validate:{
            min: 1,
            max: 7
        },
        allowNull: false
    },
    startTime:{
        type: DataTypes.TIME,
        allowNull: false
    },
    endTime:{
        type: DataTypes.TIME,
        allowNull: false
    }
})

module.exports = Availability