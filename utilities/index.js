const categoriesData = require('../models/categorias')
const fs = require('fs').promises;
const path = require('path');





const Util = {}


Util.getCategoriesSection = async function (req, res, next) {
    let data = await categoriesData.getCategories()
    const filePath =path.join(__dirname, '..', 'public', 'json', 'categorias.json' )
    const response = await fs.readFile(filePath, 'utf8');
    const localdata = JSON.parse(response)    

    if(data && data.length > 0) {
        // console.log(data);
    let section = "<section class = 'categories '>"
    section += '<h2 class="title"> Explora nuestros productos</h2>'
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

    } else {
    console.log('Categories data for home page fetched from local data');
    let section = "<section class = 'categories '>"
    section += '<h2 class="title"> Explora nuestros productos</h2>'
    section += '<ul class= "section">'
    localdata.forEach((item) => {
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
    
    
    
}


Util.getCategoriesList = async function (req, res, next) {
    let data = await categoriesData.getCategories()
    const filePath =path.join(__dirname, '..', 'public', 'json', 'categorias.json' )
    const response = await fs.readFile(filePath, 'utf8');
    const localdata = JSON.parse(response)    


    if(data && data.length > 0) {
        // console.log(data);
    let section = "<ul class= 'categories-nav-list'>"
    data.forEach((item) => {
        section += "<li class= 'nav-list-element'>"
        section += 
        '<a class = "nav-list-link" href="/categoria/'+ item.codigo +
        '" title = "Ver los productos de la categoria ' +
        item.nombre +
        '"> '+ item.nombre +'</a>' 
        
        section += "</li>"
        
    })
    section += '</ul>'
    return section;

    } else {
    console.log('Categories data for home page fetched from local data');
    let section = "<ul class= 'categories-nav-list'>"
    
    localdata.forEach((item) => {
        section += "<li class= 'icons-categories'>"
        section += 
        '<a class = "box-border" href="/categoria/' +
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

    return section;

    }
    
    
    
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
                <button class="like">
                    <iconify-icon   class="like-icon" icon="icon-park-outline:like" ></iconify-icon>
                </button>
                <div class="namePrice">
                    
                    <h3>
                        <a href="producto/${product.codigo_producto}" title="Ver detalles de ${product.nombre}">
                            ${product.nombre}
                        </a>
                    </h3>
                    <div class="prod-vol">
                    <p>5 ml</p>
                    <p>10 ml</p>
                    </div>
                    <p class="description">${product.descripcion}</p>
                    <div class="price-cart">
                    <span>$${new Intl.NumberFormat('en-US').format(product.precio)}</span>
                    <button id="addToCart" class="add-to-cart-button" data-id="${product.codigo_producto}">
                    <iconify-icon class="cart-card"  icon="basil:shopping-cart-outline" ></iconify-icon>
                    <p>Agregar al carrito</p>
                    </button>
                    </div>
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
                <button class="add-to-cart" type="button" data-id="${data.codigo_producto}">Agregar al carrito</button>
            </div>
            
        </section>`
    } else {
        section += '<p class="notice">Lo sentimos, no se encontró el producto.</p>'
    }
    return section
}

Util.buildCardsForCarousel = async function (data) {
    const defaultImage = '/images/default-product.webp';
    
    if (!data || data.length === 0) {
        return '<p class="notice"> Mil disculpas, no se encontró productos que coincidan.</p>';
    }
    
    let carousel_cards = "";
    
    data.forEach(product => {
        const productImage = (product.imagen && product.imagen !== '') 
            ? product.imagen 
            : defaultImage;
        
        carousel_cards += `
            <div class = 'box-border carousel-card snap-item'>
                <a  href="categoria/producto/${product.codigo_producto}" title="Ver detalles de ${product.nombre}">
                    <img 
                        src="${productImage}" 
                        alt="Imagen de ${product.nombre}"
                        onerror="this.onerror=null; this.src='${defaultImage}'"
                    />
                    
                    
                </a>
                <button class="like">
                    <iconify-icon   class="like-icon" icon="icon-park-outline:like" ></iconify-icon>
                </button>
                <div class="namePrice">
                    
                    <h3>
                        <a href="producto/${product.codigo_producto}" title="Ver detalles de ${product.nombre}">
                            ${product.nombre}
                        </a>
                    </h3>
                    <div class="prod-vol">
                    <p>5 ml</p>
                    <p>10 ml</p>
                    </div>
                    <p class="description">${product.descripcion}</p>
                    <div class="price-cart">
                    <span>$${new Intl.NumberFormat('en-US').format(product.precio)}</span>
                    <button id="addToCart" class="add-to-cart-button" data-id="${product.codigo_producto}">
                    <iconify-icon class="cart-card"  icon="basil:shopping-cart-outline" ></iconify-icon>
                    <p>Agregar al carrito</p>
                    </button>
                    </div>
                </div>
            </div>
        `;
    });
    
    return carousel_cards;
}

// Util.buildCardsForCarousel = async function (data) {
//     const defaultImage = '/images/default-product.webp';
    
//     if (!data || data.length === 0) {
//         return '<p class="notice">Mil disculpas, no se encontraron productos que coincidan.</p>';
//     }
    
//     // Using .map() and .join('') is cleaner, faster, and avoids variable mutation bugs
//     const carousel_cards = data.map(product => {
//         const productImage = (product.imagen && product.imagen !== '') 
//             ? product.imagen 
//             : defaultImage;
        
//         // Format price safely (fallback to 0 if price is missing)
//         const formattedPrice = product.precio 
//             ? new Intl.NumberFormat('es-BO').format(product.precio) 
//             : '0.00';

//         return `
//             <div class="box-border card-list snap-item">
//                 <a href="producto/${product.codigo_producto}" title="Ver detalles de ${product.nombre}">
//                     <img 
//                         src="${productImage}" 
//                         alt="Imagen de ${product.nombre}"
//                         onerror="this.onerror=null; this.src='${defaultImage}'"
//                     />
//                 </a>
//                 <button class="like" aria-label="Agregar a favoritos">
//                     <iconify-icon class="like-icon" icon="icon-park-outline:like"></iconify-icon>
//                 </button>
//                 <div class="namePrice">
//                     <h2>
//                         <a href="producto/${product.codigo_producto}" title="Ver detalles de ${product.nombre}">
//                             ${product.nombre}
//                         </a>
//                     </h2>
//                     <div class="prod-vol">
//                         <p>5 ml</p>
//                         <p>10 ml</p>
//                     </div>
//                     <p class="description">${product.descripcion || ''}</p>
//                     <div class="price-cart">
//                         <!-- Updated currency symbol to match Bolivian context (Bs) -->
//                         <span>Bs ${formattedPrice}</span>
//                         <button class="add-to-cart-button">
//                             <iconify-icon class="cart-card" icon="basil:shopping-cart-outline"></iconify-icon>
//                             <p>Agregar al carrito</p>
//                         </button>
//                     </div>
//                 </div>
//             </div>
//         `;
//     }).join('');
    
//     return carousel_cards;
// };


Util.getLocalStorage = function(key) {
    return JSON.parse(localStorage.getItem(key)) || [];
}

Util.setLocalStorage = function(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}




module.exports = Util

