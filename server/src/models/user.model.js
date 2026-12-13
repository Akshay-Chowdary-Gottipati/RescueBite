import mongoose from "mongoose";

const userSchema=new mongoose.Schema(
    {
        name:{
            type : String,
            required : true,
            trim : true
        },
        email :{
            type : String,
            required : true,
            trim : true,
            lowercase : true,
            unique : true,
            match:[
                /^[^/s@]+@[^/s@]+\.[^/s@]+$/,
                    "please enter valid email address..."
            ]
        },
        password :{
            type : String,
            required : true,
            select : false
        },
        role :{
            type : String,
            required : true,
            enum:["restaurant","ngo"]
        }

    },
    {
        timestamps: true

    }
);

const User = mongoose.model("User",userSchema);

export default User;