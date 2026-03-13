const { sequelize } = require('../../config/mysql');
const { DataTypes } = require('sequelize');

const ParqueoParqueaderos = sequelize.define(
    "parqueo_parqueaderos",
    {
        pro_id:{ 
            type: DataTypes.STRING,
            primaryKey: true,
        },  
        pro_nombre: {
            type: DataTypes.STRING,
        },    
        pro_descripcion: {
            type: DataTypes.STRING,
        },
        pro_img: {
            type: DataTypes.STRING,
        },
        com_id: {
            type: DataTypes.STRING,
        },
        est_estado: {
            type: DataTypes.STRING,
        },
    }
);

module.exports = ParqueoParqueaderos;