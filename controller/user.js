import { json } from "express";
import User from "../models/user.js";

import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const signup = async (req, res) => {
  try {
    const { userName, email, password } = req.body;
    if (!userName || !email || !password) {
      return res.status(403).json({
        success: false,
        message: "All fields are reuired",
      });
    }

    const user = await User.findOne(email);
    if (user) {
      return res.status(403).json({
        success: false,
        message: "This email is register already with another account",
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash(password, salt);

    await User.create({
      userName,
      email,
      hashPassword,
    });
    return res.status(201).json({
      success: true,
      message: "User is created successfully",
    });
  } catch {
    return res.status(501).json({
        success:false,
        message:"Internal server error"
    })
  }
};


const login = async (req,res)=>{
    try {
        const {email,password}=req.body;
        if(!email || !password){
            return res.status(403).json({
                success:false,
                message:"All fields are reuired"
            })
        }

        const user = await User.findOne(email);
        if(!user){
            return res.status(401).json({
                success:false,
                message:"Invalid credentials"
            })
        }

        const isCorrectPassword = await bcrypt.compare(password,user.password);
        if(!isCorrectPassword){
             return res.status(401).json({
                success:false,
                message:"Invalid credentials"
            })
        }
      const token = await jwt.sign({userName,email},process.env.JWT_SECRET,{expiresIn:'30m'})
        return res.status(200).json({
            success:true,
            message:"User login successfully",
            token
        })


    } catch (error) {
         return res.status(501).json({
        success:false,
        message:"Internal server error"
    })
    }
}


export {signup,login};