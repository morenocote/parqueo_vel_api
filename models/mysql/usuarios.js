const { sequelize } = require('../../config/mysql');
const { DataTypes } = require('sequelize');

const Usuarios = sequelize.define(
    "usuarios",
    {
        id:{ 
            type: DataTypes.STRING,
            primaryKey: true,
        },  
        nombre: {
            type: DataTypes.STRING,
        },    
        telefono: {
            type: DataTypes.STRING,
            unique: true,
        },
        email: {
            type: DataTypes.STRING,
            unique: true,
        },
        pass: {
            type: DataTypes.STRING,
        },
        estado: {
            type: DataTypes.STRING,
        },
        fecha_registro: {
            type: DataTypes.STRING,
        },
    }
);

module.exports = Usuarios;