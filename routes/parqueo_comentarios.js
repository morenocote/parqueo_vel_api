const express = require('express');
const router = express.Router();
const { validatorCreate, validatorGet } = require('../validators/parqueo_comentarios_validators');
const { getItems, createItem, getItem } = require('../controllers/parqueo_comentarios');
const authMiddleware = require('../middleware/session');

router.get("/", authMiddleware(["all"]), getItems);

router.get("/id/:id", authMiddleware(["all"]), validatorGet, getItem);

router.post("/registrar", authMiddleware(["all"]), validatorCreate, createItem);

module.exports = router;
