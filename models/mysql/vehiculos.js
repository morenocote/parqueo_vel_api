const { sequelize } = require('../../config/mysql');
const { DataTypes } = require('sequelize');

const Vehiculos = sequelize.define(
    "vehiculos",
    {
        id:{ 
            type: DataTypes.STRING,
            primaryKey: true,
        },  
        usuario: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        tipo: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        marca: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        modelo: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        cilindraje: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        color: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        placa: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        fecha_registro: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        estado: {
            type: DataTypes.STRING,
            allowNull: false,
        },
    }
);

module.exports = Vehiculos;