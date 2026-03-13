const { check } = require('express-validator');
const validateResults = require('../utils/handleValidator');

const porEmail = [
    check("email").exists().notEmpty(),
    (req, res, next) =>{
        return validateResults(req, res, next);
    }
];

const porId = [
    check("id").exists().notEmpty(),
    (req, res, next) =>{
        return validateResults(req, res, next);
    }
];

const crear = [
    check("id").exists().notEmpty(),
    check("email").exists().notEmpty(),
    check("token").exists().notEmpty(),
    (req, res, next) =>{
        return validateResults(req, res, next);
    }
];

module.exports = { 
    porEmail,
    porId,
    crear
};