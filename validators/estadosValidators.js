const { check } = require('express-validator');
const validateResults = require('../utils/handleValidator');

const validatorCreate = [
    check("est_estado").exists().notEmpty(),
    (req, res, next) =>{
        return validateResults(req, res, next);
    }
];

const validatorGet = [
    check("est_estado").exists().notEmpty(),
    (req, res, next) =>{
        return validateResults(req, res, next);
    }
];

const validatorUpdate = [
    check("est_estado").exists().notEmpty(),
    (req, res, next) =>{
        return validateResults(req, res, next);
    }
]

module.exports = { validatorCreate, validatorGet, validatorUpdate};