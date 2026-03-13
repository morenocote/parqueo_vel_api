const { sequelize } = require('../../config/mysql');
const { DataTypes } = require('sequelize');

const TokenMsn = sequelize.define(
    "tokenmsn",
    {
        id:{ 
            type: DataTypes.STRING,
            primaryKey: true,
        },
        usuario: {
            type: DataTypes.STRING,
            unique: true,
        },    
        token: {
            type: DataTypes.STRING,
        },
    }
);

module.exports = TokenMsn;