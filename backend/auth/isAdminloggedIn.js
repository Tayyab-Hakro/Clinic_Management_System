
import jwt from "jsonwebtoken"
 export const isLoggedAdmin = async(req , res , next) =>{
    try {
      const token = req.headers.authorization?.split(" ")[1];
        if(!token){
            return res.status(401).json({sucess : false , message :"token is not avaible"})
        }
            const decoded = await jwt.verify(token , process.env.ADMIN_SECRETKEY)
        
    req.admin = decoded
    next()
} catch (error) {
            console.log(error)
    }
}