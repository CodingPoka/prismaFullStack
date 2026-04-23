

import bcrypt from "bcrypt";
import prisma from "../db/db.config.js";


//this controller for create customer

export const createCustomer= async(req, res)=>{
    try{

        const {name,email,password}=req.body;

        //check name, email and password are provided or not
        if(!name || !email || !password){
            return res.status(400).json({
                success:false,
                message:"Name, email and password are required"
            });
        }

        //check password length is at least 6 characters
        if(password.length<6){
            return res.status(400).json({
                success:false,
                message:"Password must be at least 6 characters long"
            });
        }

        //check email is already exist or not
        const existingUser= await prisma.user.findUnique({
            where:{
                email:email
            }
        });

        if(existingUser){
            return res.status(409).json({
                success:false,
                message:"Email is already registered"
            });
        }

        //hash the password
        const hashedPassword= await bcrypt.hash(password,10);

        //create new user
        const newUser= await prisma.user.create({
            data:{
                name:name,
                email:email,
                password:hashedPassword,
                role: "CUSTOMER"
            }
        });

        //remove password from the response
        const {password:_,...userWithoutPassword}=newUser;

        return res.status(201).json({
            success:true,
            message:"Customer created successfully",
            user:userWithoutPassword
        });


    }catch(error){
        //if two users try to register with the same email at the same time, it will throw P2002 error code
        if(error.code==="P2002"){
            return res.status(409).json({
                success:false,
                message:"Email is already registered"
            });
        }

        //for any other error
        return res.status(500).json({
            success:false,
            message:"Internal server error",
            error:error.message
        });
    }

}


