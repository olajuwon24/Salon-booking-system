const { DataTypes, UUIDV4 } = require("sequelize");
const sequelize = require("../config/db");


const User = sequelize.define('User', {
    id:{
        type: DataTypes.UUID,
        defaultValue: UUIDV4,
        primaryKey: true
    },
    name:{
        type: DataTypes.STRING,
        allowNull: false
    },
    email:{
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    passwordHash:{
        type: DataTypes.STRING,
        allowNull: false
    },
    role:{
        
        type: DataTypes.ENUM('admin', 'provider', 'customer'),
        defaultValue: 'customer',
        allowNull: false
    }
})

module.exports = User