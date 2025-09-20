const jwt = require("jsonwebtoken");
// SCHOOL STUDENT TEACHER
const authMiddleware = (roles = []) => {
  return (req, res, next) => {
    try {
      const token = req.header("Authorization")?.replace("Bearer ", "");
      if (!token) {
        return res.status(401).json({ success: false, message: "Login failed. Login again" });
      } else {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        // console.log("decoded token",decoded)
        if(!decoded)
        {
          return res.status(401).json({ success: false, message: "Invalid token. Please log in again." });
        }
        if (decoded) {
         
            req.user = decoded;
            if (roles.length > 0 && !roles.includes(req.user.role)) 
            {
               console.log("decoded",decoded)
              return  res.status(401).json({success: false,message:"Access denied"})
            }
            next();
        }
      }
    } catch (error) {
      console.log(error)
    }
  };
}; 
module.exports = authMiddleware;
