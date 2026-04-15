const categoriesData = require('../models/categorias')
const fs = require('fs').promises;
const path = require('path');

const Util = {}


Util.getCategoriesSection = async function (req, res, next) {
    let data = await categoriesData.getCategories()
    // console.log(data);
    let section = "<section class = 'categories '>"
    section += '<h1 class="title"> Explora nuestros productos</h1>'
    section += '<ul class= "section">'
    data.forEach((item) => {
        section += "<li class= 'icons-categories'>"
        section += 
        '<a class = "box-border" href="categoria/' +
        item.codigo +
        '" title = "Ver los productos de la categoria ' +
        item.nombre +
        '"> <figure> <img src = "' + 
        item.imagen +
        '" alt = " Imagen de la categoria ' +
        item.nombre +
        '" /> <figcaption>' +
        item.nombre + 
        '</figcaption> </figure></a>' 
        
        section += "</li>"
        
    })
    section += '</ul>'
    section += "</section>"

    return section;
    
    
}


Util.buildProdListByCatCode = async function (data) {
    const defaultImage = '/images/default-product.webp';
    
    if (!data || data.length === 0) {
        return '<p class="notice"> Mil disculpas, no se encontró productos que coincidan.</p>';
    }
    
    let grid = '<ul class= "section-list" >';
    
    data.forEach(product => {
        const productImage = (product.imagen && product.imagen !== '') 
            ? product.imagen 
            : defaultImage;
        
        grid += `
            <li class = 'box-border card-list'>
                <a  href="producto/${product.codigo_producto}" title="Ver detalles de ${product.nombre}">
                    <img 
                        src="${productImage}" 
                        alt="Imagen de ${product.nombre}"
                        onerror="this.onerror=null; this.src='${defaultImage}'"
                    />
                </a>
                <div class="namePrice">
                    
                    <h2>
                        <a href="producto/${product.codigo_producto}" title="Ver detalles de ${product.nombre}">
                            ${product.nombre}
                        </a>
                    </h2>
                    <span>$${new Intl.NumberFormat('en-US').format(product.precio)}</span>
                </div>
            </li>
        `;
    });
    
    grid += '</ul>';
    return grid;
}


Util.buildPageByProdCode = async function(data) {
    let section;
    const defaultImage = '/images/default-product-large.webp';

    let productImage = defaultImage;
    
    // Función para verificar si una imagen existe físicamente
    async function imageExists(imagePath) {
        try {
            // Convertir ruta URL a ruta del sistema de archivos
            const fullPath = path.join(__dirname, '../public', imagePath);
            await fs.access(fullPath);
            return true;
        } catch {
            return false;
        }
    }

    // Verificar imagen adicional

    if (data.imagenes_adicionales && 
        Array.isArray(data.imagenes_adicionales) && 
        data.imagenes_adicionales.length > 0 && 
        data.imagenes_adicionales[0]) {
        
        const imagePath = data.imagenes_adicionales[0];
        const exists = await imageExists(imagePath);
        
        if (exists) {
            productImage = imagePath;
        }
    }

    

    let instock

    if(data.stock > 0) {
        instock = "Si"
    } else {
        instock = "Solo a pedido"
    }
    if(data) {
        section = `
        <section class= "details-page">
            <div class= "full-prod-image">
                <img src= "${productImage}" alt= "Imagen of ${data.nombre}"/>                
            </div>
            <div class= "details">
                <h3>Precio: $${new Intl.NumberFormat().format(data.precio)}</h3>
                <h3>Disponible: ${instock}</h3>
                <div>
                <h3>Descripcion: </h3>
                <p>${data.descripcion}</p>
                </div>
                <button class="add-to-cart" type="button">Agregar al carrito</button>
            </div>
            
        </section>`
    } else {
        section += '<p class="notice">Lo sentimos, no se encontró el producto.</p>'
    }
    return section
}

module.exports = Util

