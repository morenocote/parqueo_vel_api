const { matchedData } = require('express-validator');
const { usuariosModels } = require('../models');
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
        const user = req.user
        const data = await usuariosModels.findAll({});
        res.send({data, user});
    } catch (error) {
        httpError(res, "ERROR_GET_ITEM_USER");
    }
};

const getItem = async (req, res) => {
    try {
        req = matchedData(req)
        const { usu_documento } = req
        const data = await usuariosModels.findByPk(usu_documento);
        console.log(data)
        res.send({data});
    } catch (e) {
        httpError(res, "ERROR_GET_USER")
    }
};


const createItem = async (req, res) => {
    try {
        console.log('creando el usuario.....')
        req = matchedData(req);//matchedData nos limpia la data para evitar que pasen datos basura
        console.log('limpiando la data : ',req);
        const password = await encrypt(req.usu_password); //encriptamos el password que viene en el requerimiento
        console.log('password encriptado ', password);
        const body =  { ...req, usu_password: password } //spread operator(...) devuelve los argunetos sin llaves
        console.log('cuerpo luego de encriptar ', body)
        const dataUser = await usuariosModels.create(body)
        dataUser.set("password", undefined,{ strict: false })
        //res.send({dataUser})
        /*const { body } = req
        console.log(body)
        const data = await usuariosModels.create(body)
        console.log('la data');
        console.log(data);*/
        res.send('success');
    } catch (error) {
        httpError(res, "ERROR_CREATE_USUARIO");
    }
};

const updateItem = async (req, res) => {
    try {
        console.log('actualizando el usuario.....')
        const { body } = req
        console.log(body)
        const data = await usuariosModels.update(
            {
                usu_nombres: body.Nombre,
                usu_apellidos: body.Apellido,
                usu_telefono2: body.Tel2,
                usu_eps: body.EPS,
                usu_rh: body.RH,
            },
            {
                where: { usu_documento : body.usu_documento },
            }
        )
        console.log(data);
        res.send({data})
    } catch (error) {
        httpError(res, "ERROR_UPDATE_USER");
    }
};

const login = async (req, res) =>{
    try {
        req = matchedData(req)//limpiamos la data
        console.log('data limpia en login ', req)
        const user = await usuariosModels.findOne({where: { usu_email: req.usu_email}})
        console.log('trajo esto ', user)
        //const project = await Project.findOne({  { title: 'My Title' } });
        //.select('password email rol name');//filtramos el documento por el email
        if (!user) {//si no existe msn y se salga
            httpError(res, "USER_NOT_EXISTS", 404)
            return
        }
        //creamos variables con la contraseña del documento filtrado
        const hashPassword = user.get('usu_password');
        console.log('hashPassword', hashPassword)
        //console.log(hashPassword);// mostramos por consola la contraseña encriptada que llega desde el documento

        //comparamos la contraseña que llegua desde el requerimiento con la filtrada del documento
        const check = await compare(req.usu_password, hashPassword)
        if (!check) {
            httpError(res, "PASSWORD_INVALID", 401) 
            return
        }
        //se crea una constante para construir la respuesta donde la password no se muestre
        user.set('usu_password', undefined, {strict: false})
        const data = {
            token: await tokenSign(user),
            user
        }

        res.send({data})

    } catch (e) {
        httpError(res, "ERROR_LOGIN");
    }
};


const deleteItem = async (req, res) => {
    try {
        req = matchedData(req)
        const {id} = req
        const data = await usuariosModels.deleteOne({_id:id});
        res.send({data});
    } catch (e) {
        httpError(res, "ERROR_DELETE_USER")
    }
};

module.exports = {
    getItems, getItem, createItem, updateItem, deleteItem, login
}