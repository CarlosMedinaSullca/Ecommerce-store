const utilities = require("../utilities/")
const productModel = require("../models/product")

const baseController = {}


baseController.buildHome = async function(req,res) {
    const productCategories = await utilities.getCategoriesSection();
    const navListProductCats = await utilities.getCategoriesList()
    const best_seller_data = await productModel.getProductByBestSellerAttribute();
    const best_seller_render = await utilities.buildCardsForCarousel(best_seller_data)
    res.render("index", {
        title: "Pagina de inicio", 
        categories: productCategories,
        carousel: best_seller_render,
        navlist : navListProductCats,
     })
}


module.exports = baseController