import mongoose from "mongoose"

const adminSchema = mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique : true ,
        lowercase : true,
        trim : true
    },
    password: {
        type: String,
        required: true,
    },
    role : {
        type : String , 
        default : "admin",
        enum : ["admin"]
    },
    officeDivision: {
        type: String,
        required: true,
        select: false
    }
}, {timestamps: true})

export const Admin = mongoose.model("Admin" , adminSchema);