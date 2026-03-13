const { check } = require('express-validator');
const validateResults = require('../utils/handleValidator');

const validatorCreateUser = [
    check("usu_id").exists().notEmpty(), 
    check("usu_nombre").exists().notEmpty(),  
    check("usu_telefono").exists().notEmpty(), 
    check("usu_email").exists().notEmpty(), 
    check("usu_password").exists().notEmpty(),
    check("est_estado").exists().notEmpty(), 
    (req, res, next) =>{
        return validateResults(req, res, next);
    }
];

const validatorLogin = [
    check("usu_email").exists().notEmpty(),
    check("usu_password").exists().notEmpty(),
    (req, res, next) =>{
        return validateResults(req, res, next);
    }
];

const validatorGetUser = [
    check("usu_documento").exists().notEmpty(),
    (req, res, next) =>{
        return validateResults(req, res, next);
    }
];

const validatorUpdateUser = [
    check("usu_documento").exists().notEmpty(),
    (req, res, next) =>{
        return validateResults(req, res, next);
    }
]

module.exports = { validatorCreateUser, validatorGetUser, validatorLogin, validatorUpdateUser};