import jwt from "jsonwebtoken";


//auth user
const authUser = async (req,res,next)=>{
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
          req.user = { id: decoded.id };
          next();
        });
      } catch (error) {
        res.status(500).json({ success: false, message: "Server error" });
      }
}

export default authUser
