const { check } = require('express-validator');
const validateResults = require('../utils/handleValidator');

const validatorCreate = [
    check("com_id").exists().notEmpty(), 
	check("com_nombre").exists().notEmpty(), 
	check("com_email").exists().notEmpty(), 
    check("com_descripcion").exists().notEmpty(), 
    check("com_img").exists().notEmpty(), 
    check("com_latitud").exists().notEmpty(), 
    check("com_longitud").exists().notEmpty(), 
    check("com_direccion").exists().notEmpty(), 
    check("com_ciudad").exists().notEmpty(), 
	check("com_horario").exists().notEmpty(), 
	check("com_telefono").exists().notEmpty(), 
    check("usu_id").exists().notEmpty(),
	check("cat_nombre").exists().notEmpty(), 
    check("est_estado").exists().notEmpty(), 	
    (req, res, next) =>{
        return validateResults(req, res, next);
    }
];

const validatorGet = [
    check("com_id").exists().notEmpty(),
    (req, res, next) =>{
        return validateResults(req, res, next);
    }
];

const validatorUpdate = [
    check("com_id").exists().notEmpty(),
    (req, res, next) =>{
        return validateResults(req, res, next);
    }
]

const validatorGetCat = [
    check("cat_nombre").exists().notEmpty(), 
    (req, res, next) =>{
        return validateResults(req, res, next);
    }
]

module.exports = { validatorCreate, validatorGet, validatorUpdate, validatorGetCat};