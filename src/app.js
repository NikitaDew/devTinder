const express = require("express");

const {userAuth, adminAuth} = require("./middlewares/auth")

const app = express();

app.use("/user",userAuth,(req, res, next)=>{
    console.log("route handler 1")
    res.send("route handler 1")
}
)
app.use("/admin", adminAuth)

app.use("/admin/login",(req, res)=>{
    console.log("admin handler login")
    res.send("admin handler login")
})

app.use("/admin/getAllData",(req, res)=>{
    console.log("admin handler getAllData")
    res.send("getting all data")
})

app.listen("7777",()=>{
    console.log("Server is successfully running on port 7777")
})