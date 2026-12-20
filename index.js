require('dotenv').config();
const sequelize = require('./src/config/db');
const app = require('./src/app');

const startServer = async () => {
  try {
    await sequelize.authenticate();
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log('Server is now active on port:', PORT));
  } catch (error) {
    console.log('Something went wrong:', error.message);
    process.exit(1);
  }
};

startServer();