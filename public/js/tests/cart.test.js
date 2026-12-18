import {sumUpRepetedItems} from "../../utilities/util.mjs";


let emptyListOfProducts = []


let product = {
  "_id": {
    "$oid": "67f9a1234567890abc000114"
  },
  "nombre": "Difusor de Aroma 500ml",
  "slug": "difusor-aroma-500ml",
  "codigo_producto": "PROD_DIF_500_014",
  "codigo_categoria": "CAT_DIF_003",
  "categoria": "difusores",
  "precio": 45.99,
  "precio_oferta": 39.99,
  "moneda": "USD",
  "imagen": "/images/difusor-500ml.webp",
  "imagenes_adicionales": [
    "/images/difusor-500ml-2.webp",
    "/images/difusor-500ml-3.webp"
  ],
  "descripcion": "Difusor de aroma ultrasónico con capacidad de 500ml. Cuenta con luces LED cambiantes, temporizador y apagado automático.",
  "descripcion_corta": "Ultrasónico con luz LED",
  "stock": 25,
  "activo": true,
  "destacado": true,
  "orden": 1,
  "especificaciones": {
    "capacidad": "500ml",
    "tecnologia": "Ultrasónico",
    "autonomia": "8-10 horas",
    "luces_led": "7 colores",
    "temporizador": "1h, 3h, 6h",
    "apagado_automatico": true,
    "material": "Plástico BPA free",
    "cobertura": "30-40 m²"
  },
  "caracteristicas": [
    "Ultra silencioso",
    "7 luces LED cambiantes",
    "Temporizador ajustable",
    "Apagado automático por falta de agua",
    "Sin calor, mantiene las propiedades"
  ],
  "incluye": [
    "Difusor",
    "Cable USB",
    "Manual de usuario",
    "Garantía de 1 año"
  ],
  "fecha_creacion": {
    "$date": "2025-04-11T10:00:00.000Z"
  },
  "bestseller": true
}

test('Item added to the empty list with count 1', () => {
    let modifiedProduct = sumUpRepetedItems(emptyListOfProducts, product)
    expect(modifiedProduct.count).toEqual(1);
});