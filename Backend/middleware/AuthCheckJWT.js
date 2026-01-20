import dotenv from 'dotenv'
import jwt from "jsonwebtoken";
dotenv.config();

const checkAuth = async (req, res, next) => {
  try{

    const authHeaders = req.headers.authorization;
    const secretKey = process.env.MY_SECRET_KEY;
    
    if (!authHeaders) {
      return res.status(429).json({
        message: "Auth Headers are missing",
      });
    }
    
    const authToken = authHeaders.split(" ")[1];
    
    if (!authToken) return res.status(401).json({ message: "Token is missing" });
    
    const decoded = await jwt.decode(authToken, secretKey);
    
    req.user = decoded
    next();
  }catch(error){
    console.log(error)
    return res.status(403).json({ message: "Invalid or expired token" });
  }

};


export default checkAuth