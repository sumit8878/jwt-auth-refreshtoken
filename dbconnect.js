const mongoose = require("mongoose");

const connectdb = async ()=>{
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("mongoDB is connect successufully");
    } catch (error) {
        console.error("mongodb does not connected");
        process.exit(1);
    }
};

module.exports = connectdb;
