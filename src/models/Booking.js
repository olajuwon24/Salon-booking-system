const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Booking = sequelize.define('Booking', {
    id:{
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    customerId:{
        type: DataTypes.UUID,
        references:{
            model: 'User',
            key: 'id'
        },
        allowNull: false
    },
    providerId:{
        type: DataTypes.UUID,
        references:{
            model: 'User',
            key: 'id'
        },
        allowNull: false
    },
    serviceId:{
       type: DataTypes.INTEGER,
        references:{
            model: 'Service',
            key: 'id'
        },
        allowNull: false
    },
    startAt:{
        type: DataTypes.DATE,
        allowNull: false
    },
    endAt:{
        type: DataTypes.DATE,
        allowNull: false
    },
    status:{
        type: DataTypes.ENUM('pending', 'confirmed', 'cancelled', 'completed'),
        allowNull: false,
        defaultValue: 'pending'
    }
});

module.exports = Booking