require('dotenv').config();
const { Sequelize } = require('sequelize');

let sequelize;

console.log('DB_URL set?', Boolean(process.env.DB_URL));
console.log('DB_HOST:', process.env.DB_HOST);

if (process.env.DB_URL) {
  sequelize = new Sequelize(process.env.DB_URL, {
    dialect: 'postgres',
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false,
      },
    },
    logging: false,
  });
} else {
  sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
      host: process.env.DB_HOST || 'localhost',
      dialect: 'postgres',
      logging: false,
    }
  );
}

module.exports = sequelize;