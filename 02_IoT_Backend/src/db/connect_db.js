import dns from 'dns'
dns.setServers(['8.8.8.8', '8.8.4.4']);

import dotenv from "dotenv";
dotenv.config({ path: "./.env" });

import mongoose from "mongoose";
const uri = `mongodb+srv://${process.env.MONGODB_USER}:${process.env.MONGODB_PASSWORD}@cluster0.z5vtrwx.mongodb.net/iotbackend?retryWrites=true&w=majority`;
// console.log(uri);

const clientOptions = { serverApi: { version: '1', strict: true, deprecationErrors: true } };

const connect_db = async() => {
    try {
        await mongoose.connect(uri, clientOptions);
        await mongoose.connection.db.admin().command({ ping: 1 });
        console.log("Pinged your deployment. You successfully connected to MongoDB!");
      } catch (err) {
        console.error("Error connecting to MongoDB:", err);
        process.exit(1); 
      } 
}

export default connect_db