const { matchedData } = require('express-validator');
const { bmiModels } = require('../models');
const { tokenSign, verifyToken } = require('../utils/handleJwt')
const { encrypt, compare } = require('../utils/handlePassword')
const { httpError } = require('../utils/handleError');

/**
 * funcion getItems donde se requiere el modelo de esta collecion
 * utilizamos try catch para manejo de errores
 * se requiere el userModel donde se estructura la lógica de la colleción
 * @param {*} req 
 * @param {*} res 
 */
const getItems = async (req, res) => {
    try {
        const bmi = req.user
        const data = await bmiModels.findAll({});
        res.send({data, bmi});
    } catch (error) {
        httpError(res, "ERROR_GET_ITEM_BMI");
    }
};

const getItem = async (req, res) => {
    try {
        req = matchedData(req)
        const { usu_documento } = req
        const data = await bmiModels.findOne({where: { usu_documento: usu_documento}})
        console.log(data)
        res.send({data});
    } catch (e) {
        httpError(res, "ERROR_GET_BMI")
    }
};


const createItem = async (req, res) => {
    try {
        const { body } = req
        console.log(body)
        const data = await bmiModels.create(body)
        //res.send({data})
        res.send('ok');
    } catch (error) {
        httpError(res, "ERROR_CREATE_BMI");
    }
};

const updateItem = async (req, res) => {
    try {
        console.log('actualizando el bmi.....')
        const { body } = req
        console.log(body)
        const data = await bmiModels.update(
            {
                res_id: body.id,
                usu_documento: body.usu_documento,
                res_genero: body.res_genero,
                res_edad: body.res_edad,
                res_altura: body.res_altura,
                res_peso: body.res_peso,
                res_bmi: body.res_bmi,
                res_resultado: body.res_resultado,
                est_estado: body.est_estado,
            },
            {
                where: { res_id : body.res_id },
            }
        )
        console.log(data);
        res.send({data})
    } catch (error) {
        httpError(res, "ERROR_UPDATE_BMI");
    }
};


const deleteItem = async (req, res) => {
    try {
        req = matchedData(req)
        const {id} = req
        const data = await bmiModels.deleteOne({res_id:id});
        res.send({data});
    } catch (e) {
        httpError(res, "ERROR_DELETE_USER")
    }
};

module.exports = {
    getItems, getItem, createItem, updateItem, deleteItem
}