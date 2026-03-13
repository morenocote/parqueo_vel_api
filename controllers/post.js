const { matchedData } = require('express-validator');
const { postModels } = require('../models');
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
        const tips = req.tips
        const data = await postModels.findAll({});
        res.send({data, tips});
    } catch (error) {
        httpError(res, "ERROR_GET_ITEM_TIPS");
    }
};

const getItem = async (req, res) => {
    try {
        req = matchedData(req)
        const { enf_enfermedad } = req
        const data = await postModels.findOne({where: { enf_enfermedad: enf_enfermedad}})
        console.log(data)
        res.send({data});
    } catch (e) {
        httpError(res, "ERROR_GET_TIPS")
    }
};


const createItem = async (req, res) => {
    try {
        const { body } = req
        console.log(body)
        const data = await postModels.create(body)
        //res.send({data})
        res.send('ok');
    } catch (error) {
        httpError(res, "ERROR_CREATE_TIPS");
    }
};

const updateItem = async (req, res) => {
    try {
        console.log('actualizando las dietas...')
        const { body } = req
        console.log(body)
        const data = await postModels.update(
            { 
                die_id: body.die_id,
                die_nombre: body.die_nombre,
                die_discripcion: body.die_discripcion,
                die_img: body.die_img,
                enf_enfermedad: body.enf_enfermedad,
                est_estado: body.est_estado,
            },
            {
                where: { die_id : body.die_id },
            }
        )
        console.log(data);
        res.send({data})
    } catch (error) {
        httpError(res, "ERROR_UPDATE_TIPS");
    }
};


const deleteItem = async (req, res) => {
    try {
        req = matchedData(req)
        const {id} = req
        const data = await postModels.deleteOne({act_id:id});
        res.send({data});
    } catch (e) {
        httpError(res, "ERROR_DELETE_USER")
    }
};

module.exports = {
    getItems, getItem, createItem, updateItem, deleteItem
}