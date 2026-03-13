const { matchedData } = require('express-validator');
const { ParqueoComentarios } = require('../models');
const { httpError } = require('../utils/handleError');

const getItems = async (req, res) => {
    try {
        //findAll para sequelize y find para mongoose
        const data = await ParqueoComentarios.findAll();
        res.send({data});
    } catch (error) {
        httpError(res, `ERROR_GET_ITEM_COMENTARIOS`);
    }
};

const getItem = async (req, res) => {
    try {
        req = matchedData(req)
        const {id} = req
        const data = await ParqueoComentarios.findByPk(id);
        res.send({data});
    } catch (e) {
        httpError(res, "ERROR_GET_COMENTARIO_PARQUEO")
    }
};

const createItem = async (req, res) => {
    try {
        const { body } = req
        const data = await ParqueoComentarios.create(body)
        res.send('ok')
    } catch (error) {
        httpError(res, "ERROR_CREATE_COMENTARIO_PARQUEO")
    }

};

const updateItem = (req, res) => {};
const deleteItem = (req, res) => {};

module.exports = {
    getItems, getItem, createItem, updateItem, deleteItem
}
