import express from 'express'
import bcrypt from "bcrypt";
import { User } from "../models/User.js";
import { Admin } from '../models/Admin.js';
import jwt from 'jsonwebtoken'

const signUp = async (req, res) => {
    try {
        const { name, email, password, location, landInAcres, role } = req.body;
        const userRole = role === "admin" ? "admin" : "farmer";

        const oldUser = await User.findOne({email});

        if(oldUser){
            return res.status(404).json({success : false , message : "User already exists , login to continue"})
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
                expiresIn: "5d"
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

export default { signUp, login }