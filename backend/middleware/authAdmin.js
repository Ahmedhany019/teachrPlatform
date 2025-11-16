
import jwt from "jsonwebtoken";

const authAdmin = (req,res,next)=>{
    try {
        const { authorization } = req.headers;
    
        if (!authorization) {
          return res.status(401).json({ success: false, message: "Unauthorized: No token provided" });
        }
    
        // تحقق من التوكن
        jwt.verify(authorization, process.env.JWT_SECRET, (err, decoded) => {
          if (err) {
            return res.status(401).json({ success: false, message: "Invalid or expired token" });
          }
          req.user = { id: decoded.id,role:decoded.role };
          if(decoded.role !== "admin"){
            return res.status(401).json({ success: false, message: "Unauthorized: You are not an admin" });
          }
          next();
        });
      } catch (error) {
        res.status(500).json({ success: false, message: "Server error" });
      }
}

export default authAdmin
