import express from 'express'
import bcrypt from "bcrypt";
import { User } from "../models/User.js";

const signUp = async (req , res) => {
    try {
        const {name , email , password , location , landInAcres} = req.body;

        if(!name || !email || !password || !location || !landInAcres){
            return res.status(400).json({success : false , message : "All fields are required to signup"})
        }

        if(password.length < 5){
            return res.status(400).json({success : true , message : "Choose a strong password"})
        }

        const hashedPass = await bcrypt.hash(password , 12);

        let user = await User.create({
            name , email , password : hashedPass , location , landInAcres
        })

        res.status(201).json({
            message : "User created successfully",
            user : {
                name : user.name  ,
                email : user.email
            }
        })

       await user.save()

        
    } catch (error) {
        res.status(500).json({message : error?.message})
    }
}

export default {signUp}