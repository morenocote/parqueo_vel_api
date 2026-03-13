const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/session');
const checkRol = require('../middleware/rol');
const { validatorCreate, validatorGet, validatorUpdate, validatorGetCat } = require('../validators/comerciosValidators');
const { getItems, getItem, createItem, deleteItem, updateItem, getItemCat } = require('../controllers/comercios');


router.get("/", getItems);

router.get("/:usu_documento", validatorGet, getItem);

router.get("/cat/:cat_nombre", validatorGetCat, getItemCat);

router.post("/crear", validatorCreate, createItem);

router.post("/update", validatorUpdate, updateItem);

router.delete("/:id", validatorGet, deleteItem);

module.exports = router;