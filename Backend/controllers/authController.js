import bcrypt from "bcrypt";
import { User } from "../models/User.js";
import { Admin } from '../models/Admin.js';
import jwt from 'jsonwebtoken'

const signUp = async (req, res) => {
    try {
        const { name, email, password, location, landInAcres } = req.body;

        if (
            !name?.trim() ||
            !email?.trim() ||
            !password ||
            !location?.trim() ||
            landInAcres === undefined ||
            landInAcres === null ||
            String(landInAcres).trim() === ""
        ) {
            return res.status(400).json({ success: false, message: "All fields are required to signup" })
        }

        const normalizedEmail = email.trim().toLowerCase();
        const oldUser = await User.findOne({ email: normalizedEmail });

        if (oldUser) {
            return res.status(409).json({ success: false, message: "User already exists , login to continue" })
        }

        if (password.length < 5) {
            return res.status(400).json({ success: false, message: "Choose a strong password (at least 5 characters)" })
        }

        const hashedPass = await bcrypt.hash(password, 12);

        let user = await User.create({
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPass,
            location: location.trim(),
            landInAcres,
            role: "farmer"
        })

        const token = jwt.sign(
            {
                id: user._id,
                email: user.email,
                role: user.role,
            },
            process.env.JWT_SECRETE,
            {
                expiresIn: "3d"
            }
        )

        res.status(201).json({
            success: true,
            message: "User created successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }, token
        })
    } catch (error) {
        return res.status(500).json({ success: false, message: error?.message || "Internal server error" })
    }
}

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ success: false, message: "Email and password are required" });
        }

        const normalizedEmail = email.trim().toLowerCase();
        const exists = await User.findOne({ email: normalizedEmail });

        if (!exists) {
            return res.status(404).json({ success: false, message: "User not found , sign up to continue" })
        }

        let match = await bcrypt.compare(password, exists.password)

        if (!match) {
            return res.status(400).json({ success: false, message: "Invalid email or password" })
        }

        const token = jwt.sign(
            {
                id: exists._id,
                email: exists.email,
                role: exists.role
            },
            process.env.JWT_SECRETE,
            {
                expiresIn: "5d"
            }
        );

        return res.status(200).json({
            success: true,
            message: "Login successful",
            user: {
                id: exists._id,
                name: exists.name,
                email: exists.email,
                role: exists.role
            },
            token
        });

    } catch (error) {
        console.log("Error is : ", error);
        return res.status(500).json({ success: false, message: "Internal server error" });
    }
}


const signupAdmin = async (req, res) => {
    try {
        const { name, email, password, officeDivision, inviteCode } = req.body;

        // Validate fields
        if (!name || !email || !password || !officeDivision || !inviteCode) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        if (!process.env.ADMIN_INVITE_CODE) {
            return res.status(500).json({ success: false, message: "Admin invite code is not configured on server" });
        }

        if (String(inviteCode).trim() !== String(process.env.ADMIN_INVITE_CODE).trim()) {
            return res.status(403).json({ success: false, message: "Invalid admin invite code" })
        }

        const normalizedEmail = email.trim().toLowerCase();

        // Check whether admin already exists
        const existingAdmin = await Admin.findOne({ email: normalizedEmail });

        if (existingAdmin) {
            return res.status(409).json({
                success: false,
                message: "Admin already exists, sign in to continue"
            });
        }



        if (password.length < 5) {
            return res.status(400).json({
                success: false,
                message: "Password must contain at least 5 characters"
            });
        }

        // Hash password
        const hashedPass = await bcrypt.hash(password, 12);

        // Create admin
        const admin = await Admin.create({
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPass,
            officeDivision: officeDivision.trim()
        });

        // Generate JWT
        const token = jwt.sign(
            {
                id: admin._id,
                role: "admin"
            },
            process.env.JWT_SECRETE,
            { expiresIn: "5d" }
        );

        // Store JWT in HTTP-only cookie
        res.cookie("adminToken", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 5 * 24 * 60 * 60 * 1000
        });

        return res.status(201).json({
            success: true,
            message: "Admin registered successfully",
            admin: {
                id: admin._id,
                name: admin.name,
                email: admin.email,
                role: "admin"
            }
        });

    } catch (error) {
        console.log("Admin signup error:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


const loginAdmin = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check required fields
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        // Find admin
        const normalizedEmail = email.trim().toLowerCase();
        const admin = await Admin.findOne({ email: normalizedEmail });

        if (!admin) {
            return res.status(404).json({
                success: false,
                message: "Admin not found"
            });
        }

        // Verify password
        const isMatch = await bcrypt.compare(
            password,
            admin.password
        );

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        // Generate JWT
        const token = jwt.sign(
            {
                id: admin._id,
                role: "admin"
            },
            process.env.JWT_SECRETE,
            {
                expiresIn: "5d"
            }
        );

        // Store token in HTTP-only cookie
        res.cookie("adminToken", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 5 * 24 * 60 * 60 * 1000
        });

        return res.status(200).json({
            success: true,
            message: "Admin login successful",
            admin: {
                id: admin._id,
                name: admin.name,
                email: admin.email,
                role: "admin"
            }
        });

    } catch (error) {
        console.log("Admin login error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

const adminLogout = async (req, res) => {
    try {
        res.clearCookie("adminToken", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/"
        });

        return res.status(200).json({
            success: true,
            message: "Admin logged out successfully"
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};



const getAdminMe = async (req, res) => {
    try {
        return res.status(200).json({
            success: true,
            admin: {
                id: req.admin._id,
                name: req.admin.name,
                email: req.admin.email,
                role: "admin"
            }
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

const getUserMe = async (req, res) => {
    try {
        return res.status(200).json({ success: true, user: { id: req.user._id, name: req.user.name, email: req.user.email, role: req.user.role, location: req.user.location, landInAcres: req.user.landInAcres } });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}



export default { signUp, login, signupAdmin, loginAdmin, adminLogout, getAdminMe, getUserMe }