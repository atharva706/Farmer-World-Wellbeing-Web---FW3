import mongoose from "mongoose"

const adminSchema = mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true,
        select: false
    },
    officeDivision: {
        type: String,
        required: true,
        select: false
    }
})

export const Admin = mongoose.model("Admin" , adminSchema);