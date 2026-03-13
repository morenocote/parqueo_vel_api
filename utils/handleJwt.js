const jsonwebtoken = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET;
const getProperties = require('../utils/handleMotordb');
const propertiesKey = getProperties();
/**
 * pasar el objeto del usuario
 * @param {*} user 
 */
const tokenSign = async (user) =>{
    const sign = await jsonwebtoken.sign(
        {
            [propertiesKey.id]: user[propertiesKey.id],
            role: user.role
        },
        JWT_SECRET,
        {
            expiresIn: "2h"
        }
    )
    return sign;
}

/**
 * pasar token de sesion JWT
 * @param {*} tokenJwt 
 * @returns 
 */
const verifyToken = async (tokenJwt) =>{
    try {
        return jsonwebtoken.verify(tokenJwt, JWT_SECRET)
    } catch (e) {
        return null;
    }
}

module.exports = { tokenSign, verifyToken }