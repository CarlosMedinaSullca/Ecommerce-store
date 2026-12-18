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
const mongodb = require('./database/index')
const baseController = require('./controllers/baseController')
const catRoute = require("./routes/categoryRoute")
const productDetailsRoute = require("./routes/productRoute")
const cartRoute = require("./routes/cartRoute")
// const cookieParser = require("cookie-parser")
// const session = require("express-session")
// const MongoStore = require("connect-mongo")



/* ***********************
 * View Engine and Templates
 *************************/
app.set('view engine', 'ejs')
app.use(expressLayouts)
app.set('layout', './layouts/layout')

/* ***********************
 * Middleware
 * ************************/
// app.use(session({
//     store: MongoStore.create({
//         mongoUrl: process.env.MONGODB_URI,
//         collectionName: 'sessions',  // Optional; 'sessions' is the default
//         ttl: 60 * 60 * 24 * 14,  // optional: 14 days in seconds
//         autoRemove: 'native', // optional: uses MongoDB TTL index
//     }),
//     secret: process.env.SESSION_SECRET,
//     resave: true,
//     saveUninitialized: true,
//     name: 'sessionId',
// }))
// app.use(cookieParser())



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

// Cart route

app.use("/", cartRoute);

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