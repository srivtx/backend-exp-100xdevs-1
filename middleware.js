

function authMiddleware(req , res , next) {
    const token = req.headers.token ; 
    if (!token){
        return res.status(401).json({
            msg: "token missing"
        })
    }
    try {
        let decoded = jwt.verify(token,"srivtx_super_secret")
        req.userId = decoded.userId ; 
        next()
    }catch(err){
        res.send(401).json({
            msg:"invalid token"
        })
    }
}


module.exports = authMiddleware ; 