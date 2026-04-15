const mongodb = require('../database/index');
const fs = require('fs').promises;
const path = require('path');




async function getCategories () {
    try {
        const db= mongodb.getDb()

        if (db) {
            const collection = mongodb.getDb().db().collection('categorias');
            const data = await collection.find({}).toArray();
            if (data && data.length > 0) {
                console.log('Datos obtenidos desde MongoDB');
                return data;
            }            
        }

        // Fallback: read JSON file directly
        console.log('Usando JSON desde sistem de archivos');
        const jsonPath = path.join(__dirname, '../public/json/categorias.json');
        const jsonData = await fs.readFile(jsonPath, 'utf8');
        return JSON.parse(jsonData);
        

    } catch (error) {
        console.error('❌ Error:', error.message);
        return [];
    }
}

async function getProductByCatCode(code) {
    try {
        const db= mongodb.getDb()

        if (db) {
            const collection = mongodb.getDb().db().collection('productos');
            const data = await collection.find({codigo_categoria:code}).toArray();
            if (data && data.length > 0) {
                console.log('Datos obtenidos desde MongoDB');
                return data;
            }            
        }

        // Fallback: read JSON file directly
        console.log('Usando JSON desde sistem de archivos');
        const jsonPath = path.join(__dirname, '../public/json/productos.json');
        const jsonData = await fs.readFile(jsonPath, 'utf8');
        const parsedData = JSON.parse(jsonData)
        const filteredByCategory = parsedData.filter((product) => product.codigo_categoria == code)
        return filteredByCategory;
        

    } catch (error) {
        console.error('❌ Error:', error.message);
        return [];
    }

}


module.exports = {getCategories, getProductByCatCode};