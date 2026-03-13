require("dotenv").config()
const express = require('express');
const cors = require('cors');
const morganBody = require('morgan-body');
const loggerStream = require('./utils/handleLogger.js');
const dbConnectMongo = require('./config/mongo');
const { dbConnectMySql } = require('./config/mysql');
const app = express();
const MOTORDB = process.env.MOTORDB;

app.use(cors());
app.use(express.json())
app.use(express.static("storage"))

/**
 *mensajea al slack 
 */
/*morganBody(app, {
    noColors: true,
    stream: loggerStream,
    skip: function(req, res) {
        return res.statusCode < 400;
    }
})*/ 


const port = process.env.PORT || 3003;

//RUTAS
//usamos la peticion del cliente y requerimos el index de routers
app.use("/api", require("./routes/"));


app.listen(port, ()=>{
    console.log('http://localhost:'+port);
});

(MOTORDB === 'nosql') ? dbConnectMongo() : dbConnectMySql();

