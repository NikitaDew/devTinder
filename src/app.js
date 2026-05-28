const express = require("express");

const app = express();



app.use("/test",(req, res)=>{
    res.send("test page")
})

app.use("/hello", (req, res)=>{
    res.send("hellloooooo")
})

app.use("/", (req, res)=>{
    res.send("Home Page")
})

app.listen("7777",()=>{
    console.log("Server is successfully running on port 7777")
})