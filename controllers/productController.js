const productModel = require("../models/product")
const utilities = require("../utilities/")

const prodCont = {}

/* **********************
 * Build products lists by category code
 * ******************** */
prodCont.buildProdDetailsByProdCode = async function(req, res, next) {
    const productCode = req.params.codigo
    console.log(`This is the category code ${productCode}`)
    const navListProductCats = await utilities.getCategoriesList()

    const data = await productModel.getProductByProdCode(productCode)
    
    // console.log(data)
    const section = await utilities.buildPageByProdCode(data)
    const prodName = data.nombre
    res.render("./product/prodDetails", {
        title: prodName,
        grid: section, 
        navlist : navListProductCats,        

    }) 
}


prodCont.getProductsJSON = async (req, res, next) => {
    const productCode = req.params.codigo
    console.log(`This is the category code ${productCode}`)

    const product = await productModel.getProductByProdCode(productCode)
    if (product.codigo_producto) {
        return res.json(product)
    } else {
        next(new Error ("No data returned"))
    }
}

module.exports = prodCont