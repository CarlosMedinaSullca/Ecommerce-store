const utilities = require("../utilities/")

const baseController = {}


baseController.buildHome = async function(req,res) {
    const body = await utilities.getCategoriesSection()
    res.render("index", {title: "Pagina de inicio", body})
}


module.exports = baseController