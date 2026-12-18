import mongoose from 'mongoose'

const TraderContactSchema = mongoose.Schema({
    name : {
        type : String , 
        required : true,
        trim : true
    },
     businessName : {
        type : String , 
        required : true,
        trim : true
    },
     type : {
        type : String , 
        enum : ["Wholesaler" , "Distributor"],
        required : true,
    },
     phone : {
        type : String , 
        required : true,
        trim : true
    },
     marketAddress : {
        type : String , 
        required : true,
        trim : true
    },
    verified : {
        type : Boolean,
        default :true
    }
})

export { TraderContactSchema };