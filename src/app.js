const express = require("express");

const app = express();

app.get("/user",(req, res)=>{
    res.send("user get request")
})

app.post("/user", (req, res)=>{
    res.send("uset post request")
})

app.patch("/user", (req, res)=>{
    //update
    res.send("user updated successfully")
})

app.delete("/user", (req, res)=>{
    //delete
    res.send("user deleted successfully")
})

app.use("/", (req, res)=>{
    res.send("output for all other path ")
})

app.listen("7777",()=>{
    console.log("Server is successfully running on port 7777")
})