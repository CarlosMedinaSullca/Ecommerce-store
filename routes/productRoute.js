const express = require("express")
const router = new express.Router()
const productController = require("../controllers/productController")


router.get("/categoria/producto/:codigo", productController.buildProdDetailsByProdCode, productController.getProductsJSON);


// This route works with the URL in the product.js fil in js folder in public

router.get("/api/producto/:codigo", productController.getProductsJSON);

module.exports = router;