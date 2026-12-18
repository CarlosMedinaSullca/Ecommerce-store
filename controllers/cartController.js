
const utilities = require("../utilities")

const prodCont = {}

/* **********************
 * Build cart page
 * ******************** */
prodCont.buildCartPage = async function(req, res, next) {
    const navListProductCats = await utilities.getCategoriesList()   
    res.render("./cart", {
        title: "Carrito de compras", 
        navlist : navListProductCats,        

    }) 
}




module.exports = prodCont