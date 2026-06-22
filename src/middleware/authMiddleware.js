// const jwt = require("jsonwebtoken");

// const verifyToken = (req,res,next)=>{

//  const token = req.headers.authorization;

//  if(!token){
//   return res.status(401).json({
//    message:"Access Denied"
//   });
//  }

//  try{

//   const decoded = jwt.verify(
//    token.replace("Bearer ",""),
//    process.env.JWT_SECRET
//   );

//   req.admin = decoded;

//   next();

//  }catch(error){

//   res.status(401).json({
//    message:"Invalid Token"
//   });

//  }

// };

// module.exports = verifyToken;
const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader.startsWith("Bearer ")
      ? authHeader.split(" ")[1]
      : authHeader;

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.admin = decoded;

    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
};

module.exports = verifyToken;