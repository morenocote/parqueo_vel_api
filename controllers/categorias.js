const { matchedData } = require('express-validator');
const { categoriasModels } = require('../models');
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
        const data = await categoriasModels.findAll({});
        res.send({data});
    } catch (error) {
        httpError(res, "ERROR_GET_ITEMS_CATEGORIAS");
    }
};

const getItemsACTIVO = async (req, res) => {
    try {
        const data = await categoriasModels.findAll({ where: { est_estado : 'ACTIVO' }});
        res.send({data});
    } catch (e) {
        httpError(res, "ERROR_GET_BICI_ESTACION_NOMBRE")
    }
};

const getItem = async (req, res) => {
    try {
        req = matchedData(req)
        console.log('req: ', req)
        const {cat_id} = req
        const data = await categoriasModels.findByPk(cat_id);
        console.log(data)
        res.send({data});

    } catch (e) {
        httpError(res, "ERROR_GET_categorias:id")
    }
};


const createItem = async (req, res) => {
    try {
        const { body } = req
        console.log(body)
        const data = await categoriasModels.create(body)
        //res.send({data})
        res.send('ok');
    } catch (error) {
        httpError(res, "ERROR_CREATE_ACTIVIDADES");
    }
};

const updateItem = async (req, res) => {
    try {
        console.log('actualizando las actividades...')
        const { body } = req
        console.log(body)
        const data = await categoriasModels.update(
            { 
                act_id: body.act_id,
                act_titulo: body.act_titulo,
                act_descripcion: body.act_descripcion,
                act_img: body.act_img,
                act_duracion: body.act_duracion,
                enf_enfermedad: body.enf_enfermedad,
                est_estado: body.est_estado,
            },
            {
                where: { act_id : body.act_id },
            }
        )
        console.log(data);
        res.send({data})
    } catch (error) {
        httpError(res, "ERROR_UPDATE_ACTIVIDADES");
    }
};


const deleteItem = async (req, res) => {
    try {
        req = matchedData(req)
        const {id} = req
        const data = await categoriasModels.deleteOne({act_id:id});
        res.send({data});
    } catch (e) {
        httpError(res, "ERROR_DELETE_USER")
    }
};

module.exports = {
    getItems, 
    getItem, 
    createItem, 
    updateItem, 
    deleteItem, 
    getItemsACTIVO
}