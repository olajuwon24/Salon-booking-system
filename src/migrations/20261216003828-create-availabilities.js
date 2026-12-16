'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Availabilities', {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
      providerId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'Users', key: 'id' },
        onDelete: 'CASCADE',
      },
      dayOfWeek: { type: Sequelize.SMALLINT, allowNull: false },
      startTime: { type: Sequelize.TIME, allowNull: false },
      endTime: { type: Sequelize.TIME, allowNull: false },
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false },
    });
    await queryInterface.addConstraint('Availabilities', {
      fields: ['dayOfWeek'],
      type: 'check',
      where: { dayOfWeek: { [Sequelize.Op.between]: [1, 7] } },
      name: 'availability_day_valid',
    });
    await queryInterface.addIndex('Availabilities', ['providerId', 'dayOfWeek']);
  },

  async down(queryInterface) {
    await queryInterface.dropTable('Availabilities');
  },
};