import {Cart} from "../utilities/Cart.mjs"



document.addEventListener("DOMContentLoaded", ()=> {
    const producList = document.querySelector(".section-list")
    if(!producList) return;

    producList.addEventListener("click", async(event)=>{
        const button = event.target.closest("#addToCart");
        if(!button || !producList.contains(button)) return;

        const card = button.closest("[data-id]");
        const productCode = button.dataset.id || card?.dataset.codigo;

        if (!productCode) {
            console.warn("No se encontró el código el producto en la tarjeta.");
            return
        }

        const cart = new Cart(productCode);
        await cart.addAproductToCart();
    });
});




