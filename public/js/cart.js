import { getLocalStorage } from "../utilities/util.mjs";
import {Cart} from "../utilities/Cart.mjs"




function renderCartContents() {
    const cartItems = getLocalStorage("so-cart");
    if (cartItems.length === 0) {
      const htmlItems = "<h2 class= 'empty-cart'>El carrito aun no tiene productos agredados</h2>";
      document.querySelector(".product-list").innerHTML = htmlItems;
    } else {
      const htmlItems = cartItems.map((item) => cartItemTemplate(item));
      document.querySelector(".product-list").innerHTML = htmlItems.join("");
    }
    
}

function cartItemTemplate(item) {
    const newItem = `<li class="cart-cardd">
  <div class="imagen-titulo">
  <img
      src="${item.imagenes_adicionales[0]}"
      alt="${item.nombre}"
      style="display: block; width: 100%;"
    />
  <a href="#">
    <h2 class="card__name">${item.nombre}</h2>
  </a>
  </div>
  <div class="vol-precio">
  <p class="cart-card__capacidad"> Volumen: ${item.especificaciones.volumen || item.especificaciones.capacidad}</p>
  <p class="cart-card__price">Bs. ${item.precio}</p>
  </div>
  <div class="items-button">
  <p class="cart-card__quantity">Cantidad: ${item.count}</p>
  
  <button id="removeItem" class="remove-item" data-id="${item.codigo_producto}">
  <svg
      class="cart-card__icon"
      style="width: 20px; height: 20px;"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      <title>delete from cart</title>
      <path d="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z" />
    </svg>
  </button>
  </div>
</li>`;

  return newItem;
}

function TotalPrice() {
  const elementPrice = document.querySelector(".cart-total")
  let storage = getLocalStorage("so-cart");
  if(storage.length === 0) {
    elementPrice.innerHTML = "<h3 class='totalPrice'></h3>";
    return;
  }

  let price = 0;
  storage.forEach(element => {
    price += element.count * element.precio    
  });

  elementPrice.innerHTML= `<h3 class='totalPrice'> Precio subtotal Bs. ${price}</h3>`;
}

renderCartContents();
TotalPrice();

document.addEventListener("DOMContentLoaded", ()=> {
    const producList = document.querySelector(".product-list")
    if(!producList) return;

    producList.addEventListener("click", (event)=>{
        const button = event.target.closest("#removeItem");
        if(!button || !producList.contains(button)) return;

        const card = button.closest("[data-id]");
        const productCode = button.dataset.id || card?.dataset.codigo;

        if (!productCode) {
            console.warn("No se encontró el código el producto en la tarjeta.");
            return
        }

        const cart = new Cart(productCode);
        cart.removeFromCart();
        renderCartContents();
        TotalPrice();
    });
});