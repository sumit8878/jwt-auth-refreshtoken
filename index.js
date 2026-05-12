const express = require("express");
require("dotenv").config();
const connectdb = require("./dbconnect.js");
const authroutes = require("./authroutes.js");


connectdb();

const app = express();

app.use(express.json());

app.get("/",(req, res)=>{
    res.json({
        message:"JWT Authentication APi Is running"
    });
});

app.use("/api/auth",authroutes);


app.listen(process.env.Port || 5000,()=>{
    console.log(`server running on ${process.env.Port || 5000}`);
});