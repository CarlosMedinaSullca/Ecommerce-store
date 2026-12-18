import { getLocalStorage, setLocalStorage } from "./util.mjs";

export class Cart {
    constructor(productId) {
        this.productId = productId;
    }

    addToCart(product) {
    
        let item = product;    
        let itemsInArray = 0;
        const newStorage = getLocalStorage("so-cart");
        if (newStorage.length === 0) {
            item.count = 1;
            newStorage.push(item);
        } else {
            
            newStorage.forEach(element => {
                
                if (element.codigo_producto == item.codigo_producto) {
                    element.count += 1;
                    itemsInArray += 1;
                }            
            });
    
            if (itemsInArray === 0) {
                item.count = 1;
                newStorage.push(item);
            }
    
    
        }
        
        setLocalStorage("so-cart", newStorage);
        window.dispatchEvent(new CustomEvent("cart:updated", {detail: {cart: newStorage}}));
        console.log("Producto agregado al carrito:", item.nombre)
    }

    removeFromCart() {
    
        let id = this.productId;    
        const newStorage = getLocalStorage("so-cart");
        newStorage.forEach((element, index) => {
            if (element.codigo_producto == id) {
                if (element.count > 1) {
                    element.count -= 1;
                } else {
                    newStorage.splice(index, 1);              
                }
            }
        });
        
        setLocalStorage("so-cart", newStorage);
        window.dispatchEvent(new CustomEvent("cart:updated", {detail: {cart: newStorage}}));
        console.log("Producto retirado del carrito")
    }
    
    async addAproductToCart() {
        try {
            const productId = this.productId;
            console.log("Product ID:", productId);
    
            if (!productId) {
                console.log("No se encontró ID del producto");
                return;
            }
    
            const prodURL = "/api/producto/" + productId;
            const response = await fetch(prodURL);
            console.log("Response status", response);
            if (response.ok) {
                const product = await response.json();
                console.log("Producto obtenido:", product);
    
                this.addToCart(product);
                console.log("product added to cart", product);
                alert(`${product.nombre} agregado al carrito`)
            } else {
                console.log ("Something went wrong with adding product to cart")
            }
        } catch(error) {
            console.error("Error en addAproductToCart:", error);
            alert("Hubo un error al procesar la solicitud");
        }
        
    }

    


}