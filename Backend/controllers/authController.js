import express from 'express'
import bcrypt from "bcrypt";
import { User } from "../models/User.js";
import { Admin } from '../models/Admin.js';
import jwt from 'jsonwebtoken'

const signUp = async (req, res) => {
    try {
        const { name, email, password, location, landInAcres, role } = req.body;
        const userRole = role === "admin" ? "admin" : "farmer";

        const oldUser = await User.findOne({ email });

        if (oldUser) {
            return res.status(404).json({ success: false, message: "User already exists , login to continue" })
        }

        if (!name || !email || !password || !location || (userRole === "farmer" && !landInAcres)) {
            return res.status(400).json({ success: false, message: "All fields are required to signup" })
        }

        if (password.length < 5) {
            return res.status(400).json({ success: false, message: "Choose a strong password (at least 5 characters)" })
        }

        const hashedPass = await bcrypt.hash(password, 12);

        let user = await User.create({
            name,
            email,
            password: hashedPass,
            location,
            landInAcres
        })

        const token = jwt.sign(
            {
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
                name: user.name,
                email: user.email,
                role: user.role
            }, token
        })

        // await user.save()


    } catch (error) {
        res.status(500).json({ message: error?.message })
    }
}

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const exists = await User.findOne({ email });

        if (!exists) {
            return res.status(404).json({ success: false, message: "User not found , sign up to continue" })
        }

        let match = await bcrypt.compare(password, exists.password)

        if (!match) {
            return res.status(400).json({ success: false, message: "Invalid email or password" })
        }

        const token = jwt.sign(
            {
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
        const { name, email, password, officeDivision } = req.body;

          // Validate fields
        if (!name || !email || !password || !officeDivision) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        // Check whether admin already exists
        const existingAdmin = await Admin.findOne({ email });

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
            name,
            email,
            password: hashedPass,
            officeDivision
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
        const admin = await Admin.findOne({ email });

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
            secure: false, // true in production with HTTPS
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



export default { signUp, login, signupAdmin , loginAdmin , adminLogout, getAdminMe }