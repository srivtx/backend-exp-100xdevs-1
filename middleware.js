const jwt = require("jsonwebtoken")

function authMiddleware(req , res , next) {
    const token = req.headers.token ;
    console.log("TOKEN RECEIVED:", token); 
    
    if (!token){
        return res.status(401).json({
            msg: "token missing"
        })
    }
    try {
        let decoded = jwt.verify(token,"srivtx_super_secret")
        console.log("DECODED:", decoded);
        req.userId = decoded.userId ; 
        next()
    }catch(err){
        console.log("JWT ERROR:", err.message);
        return res.status(401).json({
            msg:"invalid token"
        })
    }
}


module.exports = authMiddleware ; 