const adminAuth =(req, res, next)=>{
    const token = "xyz";
    if(token === "xyz"){
        next()
    }else{
        res.status(401).send("admin unauthorized")
    }
}

const userAuth =(req, res, next)=>{
    let token = "abc";
    if(token === "abc"){
        next()
    }else{
        res.status(401).send("user unAthorized")
    }
}

module.exports={
    adminAuth,
    userAuth
}