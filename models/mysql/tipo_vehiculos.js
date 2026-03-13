const { sequelize } = require('../../config/mysql');
const { DataTypes } = require('sequelize');

const TipoVehiculos = sequelize.define(
    "tipo_vehiculos",
    {
        id:{ 
            type: DataTypes.STRING,
            primaryKey: true,
        },  
        nombre: {
            type: DataTypes.STRING,
        },
        estado: {
            type: DataTypes.STRING,
        },
    }
);

module.exports = TipoVehiculos;