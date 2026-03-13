const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/session');
const { porEmail, porId, crear } = require('../validators/tokenValidators');
const { getItems, getItem, createItem, patchItem, deleteItem, getItemDocument, getItemEmail } = require('../controllers/tokenMsn');

//router.get("/", authMiddleware, getItems); //con autenticación
router.get("/", getItems);

router.get("/:id",  porId, getItem);

router.get("/email/:email", porEmail, getItemEmail);

router.post("/registrar", crear, createItem);

router.patch("/:_id", porId, patchItem);

router.delete("/:_id", porId, deleteItem);

module.exports = router;
