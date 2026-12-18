const mongodb = require('../database/index');
const fs = require('fs').promises;
const path = require('path');


async function getProductByProdCode(code) {
    try {
        const db= mongodb.getDb()

        if (db) {
            const collection = mongodb.getDb().db().collection('productos');
            const data = await collection.findOne({codigo_producto:code});
            console.log(`data fetched data`, data);
            if (data) {
                console.log('Datos obtenidos desde MongoDB');
                return data;
            }  else {
                console.log('⚠️ No se encontró producto en MongoDB');
            }            
        }

        // Fallback: read JSON file directly
        console.log('Usando JSON desde sistem de archivos');
        const jsonPath = path.join(__dirname, '../public/json/productos.json');
        const jsonData = await fs.readFile(jsonPath, 'utf8');
        const parsedData = JSON.parse(jsonData)
        const filteredByProductCode = parsedData.find((product) => product.codigo_producto == code)
        if (filteredByProductCode) {
            console.log('✅ Producto encontrado en JSON');
            return filteredByProductCode;
        } else {
            console.log('⚠️ Producto no encontrado en JSON');
            return null;  // CORREGIDO: retornar null cuando no se encuentra
        }
        

    } catch (error) {
        console.error('❌ Error:', error.message);
        return null;
    }

}

async function getProductByBestSellerAttribute() {
    try {
        const db= mongodb.getDb()

        if (db) {
            const collection = mongodb.getDb().db().collection('productos');
            const data = await collection.find({bestseller:true}).toArray();
            console.log(`data fetched data`, data);
            if (data) {
                console.log('Datos obtenidos desde MongoDB');
                return data;
            }  else {
                console.log('⚠️ No se encontró producto en MongoDB');
            }            
        }

        // Fallback: read JSON file directly
        console.log('Usando JSON desde sistem de archivos');
        const jsonPath = path.join(__dirname, '../public/json/productos.json');
        const jsonData = await fs.readFile(jsonPath, 'utf8');
        const parsedData = JSON.parse(jsonData)
        const filteredByBestSellerAtribute = parsedData.filter((product) => product.bestseller == true)
        if (filteredByBestSellerAtribute) {
            console.log('✅ Producto encontrado en JSON');
            return filteredByBestSellerAtribute;
        } else {
            console.log('⚠️ Producto no encontrado en JSON');
            return null;  // CORREGIDO: retornar null cuando no se encuentra
        }
        

    } catch (error) {
        console.error('❌ Error:', error.message);
        return null;
    }

}





module.exports = {getProductByProdCode, getProductByBestSellerAttribute};