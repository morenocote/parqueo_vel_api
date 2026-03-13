const express = require('express');
const router = express.Router();
const { validatorCreateReservas, validatorGetReservas, validatorGetUsuario, validatorUpdateEstado } = require('../validators/parqueo_reservas_validators');
const { getItems, getItem, getItemUsuario, createItem, updateItem, deleteItem, updateEstadoReserva, temporizador } = require('../controllers/parqueo_reservas');
const authMiddleware = require('../middleware/session');

router.get("/", getItems);

router.get("/id/:id", authMiddleware(["all"]), validatorGetReservas, getItem);

router.get("/usuario/:usuario", authMiddleware(["all"]), validatorGetUsuario, getItemUsuario);

router.post("/registrar", validatorCreateReservas, createItem);

router.post("/temporizador", authMiddleware(["all"]), temporizador);

router.post("/updateEstado", authMiddleware(["all"]), validatorGetReservas, updateItem);

module.exports = router;
