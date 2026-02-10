// connecting mongodb

const mongoose=require("mongoose");

async function connectMongoDb(url){
   return mongoose.connect('url');   
}

module.exports={
    connectMongoDb,
}

console.log("mongodb connected");