const categoryModel = require("../models/categorias")
const utilities = require("../utilities/")

const catCont = {}

/* **********************
 * Build products lists by category code
 * ******************** */
catCont.buildProdListByCatCode = async function(req, res, next) {
    const catCode = req.params.codigo
    console.log(`This is the category code ${catCode}`)

    const data = await categoryModel.getProductByCatCode(catCode)
    // console.log(data)
    const grid = await utilities.buildProdListByCatCode(data)
    const catName = data[0].categoria.replace("-", " ")
    res.render("./categoria/productos", {
        title: "Productos de la categoría " + catName,
        grid, 

    }) 
}

module.exports = catCont