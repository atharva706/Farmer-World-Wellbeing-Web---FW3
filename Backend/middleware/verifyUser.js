
import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';

export const verifyUser = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Not authenticated as user",
            });
        }

        const token = authHeader.split(" ")[1]?.trim();

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Not authenticated as user",
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRETE);

        if (!decoded || decoded.role !== "farmer" || !decoded.email) {
            return res.status(403).json({
                success: false,
                message: "User access required",
            });
        }

        const user = await User.findOne({email : decoded.email}).select("-password");

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User account not found",
            });
        }

        req.user = user;
        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired user token"
        });
    }
};
