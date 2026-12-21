//here we not written react js ,we use common js because we are in js 
const mongoose = require('mongoose');

const mongoURI = "mongodb://localhost:27017/inotebook"

const connectToMongo = async() =>{
    try{
    await mongoose.connect(mongoURI);
        console.log("Connected to Mongo Successfully")
    } catch(error){
        console.error("MongoDB connection failed:",error);
    }
};

module.exports = connectToMongo;