const productModel = require("../models/product")
const utilities = require("../utilities/")

const prodCont = {}

/* **********************
 * Build products lists by category code
 * ******************** */
prodCont.buildProdDetailsByProdCode = async function(req, res, next) {
    const productCode = req.params.codigo
    console.log(`This is the category code ${productCode}`)

    const data = await productModel.getProductByProdCode(productCode)
    // console.log(data)
    const section = await utilities.buildPageByProdCode(data)
    const prodName = data.nombre
    res.render("./product/prodDetails", {
        title: prodName,
        grid: section, 

    }) 
}

module.exports = prodCont