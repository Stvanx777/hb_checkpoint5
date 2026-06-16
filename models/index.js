const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
  'hb',
  'angusxd123',
  '',
  {
    host: 'localhost',
    dialect: 'postgres',
    logging: false
  }
);

module.exports = sequelize;