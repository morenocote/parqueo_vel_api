const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/session');
const checkRol = require('../middleware/rol');
const { validatorCreate, validatorGet, validatorUpdate } = require('../validators/estadosValidators');
const { getItems, getItem, createItem, deleteItem, updateItem } = require('../controllers/estados');


router.get("/", getItems);

router.get("/:est_estado", validatorGet, getItem);

router.post("/crear", validatorCreate, createItem);

router.post("/update", validatorUpdate, updateItem);

router.delete("/:id", validatorGet, deleteItem);

module.exports = router;