const express = require("express")
const router = new express.Router()
const productController = require("../controllers/productController")


router.get("/categoria/producto/:codigo", productController.buildProdDetailsByProdCode);

module.exports = router;