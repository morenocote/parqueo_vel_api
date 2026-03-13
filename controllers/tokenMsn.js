const { matchedData } = require('express-validator');
const { tokensModels } = require('../models');
const { httpError } = require('../utils/handleError');

const getItems = async (req, res) => {
    try {
        //findAll para sequelize y find para mongoose
        const data = await tokensModels.findAll({});
        res.send({data});
    } catch (error) {
        httpError(res, "ERROR_GET_ITEM_TOKEN_MSN");
    }
};

const getItem = async (req, res) => {
    try {
        req = matchedData(req)
        const {_id} = req
        const data = await tokensModels.findByPk(_id);
        res.send({data});
    } catch (e) {
        httpError(res, "ERROR_GET_TOKEN_MSN")
    }
};

const getItemDocument = async (req, res) => {
    try {
        req = matchedData(req)
        const { documento } = req
        const data = await tokensModels.findOne({
            where:  {
                documento: documento
            }
        });
        res.send({data});
    } catch (e) {
        httpError(res, "ERROR_GET_TOKEN_MSN")
    }
};

const getItemEmail = async (req, res) => {
    try {
        req = matchedData(req)
        const { email } = req
        const data = await tokensModels.findAll({
            where:  {
                email: email
            }
        });
        res.send({data});
    } catch (e) {
        httpError(res, "ERROR_GET_TOKEN_MSN")
    }
};

const createItem = async (req, res) => {
    try {
        const { body } = req
        const data = await tokensModels.create(body)
        res.send('Item Create Complete')
    } catch (error) {
        httpError(res, "ERROR_CREATE_TOKEN_MSN")
    }

};

const patchItem = async (req, res) => {
    const objetoACambiar = req.body;
    const id = req.params.id;
    try {
        const data = await tokensModels.update(
        objetoACambiar,
        {
            where: { id: id }
        })
        let actual = await tokensModels.findByPk(id);
        if(actual != null){
            res.status(200).json({
                status:200,
                data: actual,
                message: "Update TOKEN_MSN"
            });
        }else{
            res.json({
                message: "Update TOKEN_MSN failed"
            });
        }

    } catch (error) {
        httpError(res, `ERROR_UPDATE_TOKEN_MSN `);
    }
};

const deleteItem = async (req, res) => {
    try {
        const {_id} = req.params
        const data = await tokensModels.destroy({
            where: { _id: _id }
        });
        res.send("Item Delete Complete");
    } catch (e) {
        httpError(res, "ERROR_DELETE_TOKEN_MSN")
    }
};

module.exports = {
    getItems, getItem, createItem, patchItem, deleteItem, getItemDocument, getItemEmail
}
