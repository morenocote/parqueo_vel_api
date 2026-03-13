const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/session');
const checkRol = require('../middleware/rol');
const { validatorCreateUser, validatorGetUser, validatorLogin, validatorUpdateUser } = require('../validators/usersValidators');
const { getItems, getItem, createItem, deleteItem, login, updateItem } = require('../controllers/usuarios');

/**
 * las rutas de las diferentes peticiones para esta colección
 */

//petición GET trae todos los documentos de la colección
//getItems es requerido desde los controladores
//utilizamos los middleware de autMiddleware y checkRol
//autMiddleware verifica que contenga un token validatorGetUser
//checkRol verifica que el rol del usuario tenga permisos para está petición
router.get("/", 
    //authMiddleware, 
    //checkRol(['admin']), 
    getItems);

//GET trae un documento específico
// validatorGetUser es un middleware que es requerido desde la carpeta validator
// Este validador se encarga de que la data que llega del cliente exista y no este vacía 

//router.get("/:id", validatorGetUser, authMiddleware, checkRol(['admin']),  getItem); //linea original
router.get("/:usu_documento", validatorGetUser, getItem);

//POST registro de un usuario
router.post("/registrar", validatorCreateUser, createItem);

router.post("/updateusuario", validatorUpdateUser, updateItem);

router.post("/login", validatorLogin, login);

//DELETE eliminar por id
router.delete("/:id", validatorGetUser, deleteItem);

//exportamos el modulo
module.exports = router;