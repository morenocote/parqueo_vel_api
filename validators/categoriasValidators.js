const { check } = require('express-validator');
const validateResults = require('../utils/handleValidator');

const validatorCreate = [
    check("act_id").exists().notEmpty(),
    check("cat_nombre").exists().notEmpty(),
    check("cat_img").exists().notEmpty(),
    check("est_estado").exists().notEmpty(),
    (req, res, next) =>{
        return validateResults(req, res, next);
    }
];


const validatorGet = [
    check("cat_id").exists().notEmpty(),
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