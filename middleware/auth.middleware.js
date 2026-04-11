import jwt from "jsonwebtoken";

function verifyToken(req,res,next){

    let token = req.headers.authorization

    if(!token){
        return res.status(401).json({msg : "token missing"})
    }

    try{
        let decoded = jwt.verify(token, process.env.JWT_SECRET)

        req.userId = decoded.userId

        next()
    }
    catch(err){
        return res.status(403).json({msg : "invalid token"})
    }
}
export default verifyToken