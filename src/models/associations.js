const Availability = require("./Availability");
const Booking = require("./Booking");
const Service = require("./Service");
const User = require("./User");


User.hasMany(Service, { foreignKey: 'providerId'});
Service.belongsTo(User, { foreignKey: 'providerId', as: 'provider'});

User.hasMany(Availability, { foreignKey: 'providerId'});
Availability.belongsTo(User, { foreignKey: 'providerId'});

User.hasMany(Booking, { foreignKey: 'customerId', as: 'customerBookings'});
Booking.belongsTo(User, { foreignKey: 'customerId', as: 'customer'});

User.hasMany(Booking, { foreignKey: 'providerId', as: 'providerBookings'});
Booking.belongsTo(User, { foreignKey: 'providerId', as: 'provider'})

Service.hasMany(Booking, { foreignKey: 'serviceId'});
Booking.belongsTo(Service, { foreignKey: 'serviceId'});


module.exports = {User, Service, Booking, Availability}