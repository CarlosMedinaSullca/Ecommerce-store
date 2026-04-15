const express = require("express")
const router = new express.Router()
const catController = require("../controllers/catController")


router.get("/categoria/:codigo", catController.buildProdListByCatCode);

module.exports = router;