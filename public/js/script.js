import { getLocalStorage } from "../utilities/util.mjs";
import {Cart} from "../utilities/Cart.mjs"

const hamButton = document.querySelector('#hamMenu');
const navigation = document.querySelector('.navigation');


hamButton.addEventListener('click', () => {
    navigation.classList.toggle('open');
    hamButton.classList.toggle('open');
});

const catButton = document.querySelector('#catMenu');
const catnavigation = document.querySelector('.prodnav');

catButton.addEventListener('click', (event)=> {
    event.stopPropagation(); // Avoids that the click triggers the document listener
    catnavigation.classList.toggle('open');
    
});

document.addEventListener('click', (event) => {
    const clickInNav = catnavigation.contains(event.target);
    const clickInButton= catButton.contains(event.target);
    // Checkin the clicks are not in any element of the dropdown list
    if (!clickInNav && !clickInButton) { 
    catnavigation.classList.remove('open');}
});


document.addEventListener('DOMContentLoaded', () => {
    const main = document.getElementById('main-content');
    const btn = document.getElementById('wa-bound-btn');
    const footer = document.getElementById('footer');
    const footerHeight = footer.offsetHeight;

    if (!main || !btn) return;

    function adjustButtonPosition() {
        const mainRect = main.getBoundingClientRect();
        const btnHeight = btn.offsetHeight;
        const offsetBottom = 24; // Distance from the bottom edge
        
        // Bottom boundary limit of the <main> block relative to viewport
        const mainBottom = mainRect.bottom;
        const windowHeight = window.innerHeight;
   

        // check if the bottom of <main> is coming into view
        if (mainBottom <= windowHeight-offsetBottom) {
            //Switch to absolute positioning inside <main> so it stops at the bottom edge
            btn.style.bottom = `${footerHeight + offsetBottom}px`;
            // btn.style.right = `${offsetBottom}px`;
        } else {
            btn.style.position = 'fixed';
            btn.style.bottom = `${offsetBottom}px`;
            btn.style.right = `${offsetBottom}px`;
        }
    }

    window.addEventListener('scroll', adjustButtonPosition);
    window.addEventListener('resize', adjustButtonPosition);

    adjustButtonPosition();
});


document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('carouselSnap');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    const scrollAmount = 270; // Card width + gap

    nextBtn.addEventListener('click', () => {
        container.scrollBy({left: scrollAmount, behavior: 'smooth'});
    })

    prevBtn.addEventListener('click', () => {
        container.scrollBy({left: -scrollAmount, behavior: 'smooth'});
    })
});

function updateCartBadge() {
    let itemsInCart = document.querySelector('.items-in-cart');
    let currentStorage = getLocalStorage("so-cart");
    let items = currentStorage.length;
    console.log(`Items in cart ${items}`)
    itemsInCart.innerHTML = items;

}

document.addEventListener('DOMContentLoaded', updateCartBadge);
window.addEventListener("cart:updated", updateCartBadge);
window.addEventListener("storage", (event)=>{
    if(event.key === "so-cart") {
        updateCartBadge();
    }
});


document.addEventListener("DOMContentLoaded", ()=> {
    const producList = document.querySelector(".carousel-snap")
    if(!producList) return;

    producList.addEventListener("click", async(event)=>{
        const button = event.target.closest("#addToCart");
        if(!button || !producList.contains(button)) return;

        const card = button.closest("[data-id]");
        const productCode = button.dataset.id || card?.dataset.codigo;
        console.log(`This is the product code ${productCode}`)

        if (!productCode) {
            console.warn("No se encontró el código el producto en la tarjeta.");
            return
        }

        const cart = new Cart(productCode);
        await cart.addAproductToCart();
    });
});

