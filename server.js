/* ******************************************
 * This server.js file is the primary file of the 
 * application. It is used to control the project.
 *******************************************/
/* ***********************
 * Require Statements
 *************************/

const express = require('express')
const env = require('dotenv').config()
const app = express()
const expressLayouts = require('express-ejs-layouts')
const static = require('./routes/static')
const mongodb = require('./database/index');
const baseController = require('./controllers/baseController');
const catRoute = require("./routes/categoryRoute");
const productDetailsRoute = require("./routes/productRoute");


/* ***********************
 * View Engine and Templates
 *************************/
app.set('view engine', 'ejs')
app.use(expressLayouts)
app.set('layout', './layouts/layout')




/* ***********************
 * Routes
 *************************/
app.use(static)

// Index route
// app.get("/", function(req, res) {
//     res.render("index", {title: 'Pagina de inicio'})
// })
app.get("/", baseController.buildHome)

// Category route
app.use("/", catRoute);

// Product details route

app.use("/", productDetailsRoute);

/* ***********************
 * Local Server Information
 * Values from .env (environment) file
 *************************/
const port = process.env.PORT
const host = process.env.HOST

mongodb.initDb((err) =>{
    if(err) {
        console.log(err);
    } else {
        console.log('Connected to DB')
    }
});

app.listen(port, () => {
    console.log(`app listening on ${host}:${port}`)
})