const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const User = require("./User");


const Service = sequelize.define('Service',{
    id:{
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    name:{
        type: DataTypes.STRING,
        allowNull: false
    },
    durationMinutes:{
        type: DataTypes.INTEGER,
        validate:{
            min: 1
        },
        allowNull: false
    },
    price:{
        type: DataTypes.DECIMAL(10, 2),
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
    
});

module.exports = Service