const express = require("express")
const router = new express.Router()
const catController = require("../controllers/catController")


router.get("/categoria/:codigo", catController.buildProdListByCatCode);
router.get("/categoria", catController.buildProdListPage );

module.exports = router;