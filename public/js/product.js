import {Cart} from "../utilities/Cart.mjs"


function getProductCodeId() {
    // Opcion 1: desde el botón
    const buttonElement = document.querySelector(".add-to-cart");
    // const productId = buttonElement.getAttribute("data-id");
    if (buttonElement) {
        return buttonElement.dataset.id;
    }

    // Opción 2: Desde la URL
    const urlParams = new URLSearchParams(window.location.search);
    let code = urlParams.get('codigo');
    if (!code) {
        const parts = window.location.pathname.split('/');
        code = parts[parts.length - 1];
    }
    return code;
    
}

const addToCartBtn = document.querySelector(".add-to-cart");
const productCode = getProductCodeId();
const cart = new Cart(productCode);

addToCartBtn.addEventListener("click", () => {
        cart.addAproductToCart();
    });


// document.addEventListener("DOMContentLoaded", () => {
//     const addToCartBtn = document.querySelector(".add-to-cart");

//     if (!addToCartBtn) {
//         console.log("Boton .add-to-cart no encontrado");
//         return
//     }
//     const productCode = getProductCodeId();
//     const cart = new Cart(productCode);

//     addToCartBtn.addEventListener("click", () => {
//         cart.addAproductToCart();
//     });
// });

