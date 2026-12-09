import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {
    //get token from cookies
    const token = req.cookies.token;
    if (!token) {
        return res.status(401).json({ message: "please login first" });
    }
    try {
        //verify JWT token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        // store user info in request object
        req.user = decoded;
        next();
    } catch (error) {
      res.status(401).json({ message: "Invalid token" });
    }
};
export default authMiddleware;