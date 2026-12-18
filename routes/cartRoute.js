const express = require("express")
const router = new express.Router()
const cartController = require("../controllers/cartController")


router.get("/cart", cartController.buildCartPage)

module.exports = router;