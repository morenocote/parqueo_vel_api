const mongoose = require('mongoose');

const dbConnectMongo = () =>{
    const DBURI = process.env.DB_URI;
    console.log(DBURI);
    mongoose.connect(DBURI,{
        useNewURlParser: true,
        useUnifiedTopology: true
    }, 
    (err, res)=>{
        if (!err) {
            console.log("CONEXION CORRECTA");
        } else {
            console.log("ERROR DE CONEXION");
        }
    })
}

module.exports = dbConnectMongo

//BD api_restaurante
//user: morenocotej
//pass: uP2lehAXqNaTNhUK

//url de la BD funcional bicycle
//DB_URI=mongodb+srv://morenocotej:j4XNK0VNSypxUOLI@cluster0.mv7um.mongodb.net/bicycleDB?retryWrites=true&w=majority