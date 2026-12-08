import express from 'express'
import bcrypt from "bcrypt";
import { User } from "../models/User.js";
import jwt from 'jsonwebtoken'

const signUp = async (req , res) => {
    try {
        const {name , email , password , location , landInAcres , role} = req.body;
        const userRole = role === "admin" ? "admin" : "farmer";

        if(!name || !email || !password || !location || (userRole === "farmer" && !landInAcres)){
            return res.status(400).json({success : false , message : "All fields are required to signup"})
        }

        if(password.length < 5){
            return res.status(400).json({success : false , message : "Choose a strong password (at least 5 characters)"})
        }

        const hashedPass = await bcrypt.hash(password , 12);

         let user = await User.create({
            name ,
            email ,
            password : hashedPass ,
            location ,
            landInAcres : userRole === "farmer" ? landInAcres : (landInAcres || "N/A") ,
            role : userRole
        })

        const token = jwt.sign(
            {
                email :  user.email,
                role : user.role,
            },
            process.env.JWT_SECRETE,
            {
                expiresIn : "5d"
            }
        )

       

        res.status(201).json({
            success : true ,
            message : "User created successfully",
            user : {
                name : user.name  ,
                email : user.email ,
                role : user.role
            }, token
        })

      // await user.save()

        
    } catch (error) {
        res.status(500).json({message : error?.message})
    }
}

export default {signUp}