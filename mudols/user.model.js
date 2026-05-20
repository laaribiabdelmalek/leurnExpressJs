import { text } from 'express'
import { Timestamp } from 'mongodb';
import mongoose from 'mongoose'

const  UserSchema ={
    email: {
        type:String,
        required: true,

    },
    password :{
        type:String,
        required :true ,

    },
    
}

const User= mongoose.model("User" ,UserSchema);
export default User;