import jwt from 'jsonwebtoken';
import { Key } from '../config.js';

export const authenticateUser = async (req, res, next) => {
    try {

        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                status: false,
                message: "Authentication token required"
            });
        }

        const token = authHeader.split(" ")[1];

        const decoded  = jwt.verify(token, Key.JWT_SECRET);

        if ( typeof decoded === "string" || !decoded.userId) {
            return res.status(402).json({ status: false, message: "Invalid Token" });
        }

        let { userId, email, name, role } = decoded ;

        req.user = { id: userId, email, name, role }
        
        next();

    } catch (error) {
        console.log("Error on authenticateUser: ", error);
        return res.status(401).json({ status: false, message: "Error on Authentication " });
    }
}