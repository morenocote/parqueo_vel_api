const { check } = require('express-validator');
const validateResults = require('../utils/handleValidator');

const validatorCreate = [
    check("pro_id").exists().notEmpty(),
    check("pro_nombre").exists().notEmpty(),
    check("pro_descripcion").exists().notEmpty(),
    check("pro_img").exists().notEmpty(),
    check("pro_valor").exists().notEmpty(),
    check("com_id").exists().notEmpty(),
    check("est_estado").exists().notEmpty(),
    (req, res, next) =>{
        return validateResults(req, res, next);
    }
];

const validatorGet = [
    check("pro_id").exists().notEmpty(),
    (req, res, next) =>{
        return validateResults(req, res, next);
    }
];

const validatorUpdate = [
    check("pro_id").exists().notEmpty(),
    (req, res, next) =>{
        return validateResults(req, res, next);
    }
]

module.exports = { validatorCreate, validatorGet, validatorUpdate};