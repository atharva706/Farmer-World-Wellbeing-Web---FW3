import mongoose from "mongoose"

const UserSchema = mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        lowercase : true , 
        unique : true,
        trim : true
    },
    password: {
        type: String,
        required: true,
    },
    location: {
        type: String,
        required: true,
    },
    landInAcres: {
        type: String,
        default: "0",
    },
    role: {
        type: String,
        enum: ["farmer", "admin"],
        default: "farmer",
    }
} , {timestamps : true});


export const User = mongoose.model("User" , UserSchema);