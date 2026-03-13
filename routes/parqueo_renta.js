const express = require('express');
const router = express.Router();
const { 
     validatorCreate, validatorGet, validatorUpdate, validatorGetUsuario
} = require('../validators/parqueo_renta_validators');
const { 
    getItems, 
    getItem, 
    createItem, 
    updateItem,
    getItemPrestamoActivo, 
    getItemAllPrestamoActivos, 
    getItemAllPrestamoFinalizados, 
    getItemsToDate,
    patchItem } = require('../controllers/parqueo_renta');
const authMiddleware = require('../middleware/session');

router.get("/",authMiddleware(["all"]), getItems);

router.get("/id/:id", authMiddleware(["all"]), validatorGet, getItem); 

router.get("/prestamoActivos", authMiddleware(["all"]), getItemAllPrestamoActivos);

router.get("/prestamoFinalizados", authMiddleware(["all"]), getItemAllPrestamoFinalizados);

router.get("/prestamoFinalizadosFilter", authMiddleware(["all"]), getItemsToDate);

router.get("/prestamoActivo/:usuario", authMiddleware(["all"]), validatorGetUsuario, getItemPrestamoActivo);

router.post("/registrar", authMiddleware(["all"]), validatorCreate, createItem);

router.post("/updateEstado", authMiddleware(["all"]), validatorGet, updateItem);

router.patch("/:id", authMiddleware(["all"]), validatorGet, patchItem);

router.put("/updateState", authMiddleware(["all"]), validatorGet, updateItem);

module.exports = router;
