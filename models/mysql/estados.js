const { sequelize } = require('../../config/mysql');
const { DataTypes } = require('sequelize');

const Estados = sequelize.define(
    "estados",
    {
        estado:{ 
            type: DataTypes.STRING,
            primaryKey: true,
        }, 
    }
);

module.exports = Estados;