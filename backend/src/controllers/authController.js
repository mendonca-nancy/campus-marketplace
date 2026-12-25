
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { get_user_by_user_name } from "../models/userModels.js";
const userLogin=async (req,res)=>{
    if (!req.body) {
        return res.status(400).json({ message: "Request body is required" });
    }
    const {user_name,password}=req.body;
    if(!user_name){
        return res.status(400).json({message:"user_name is required"});
    }
    if(!password){
        return res.status(400).json({message:"password is required"});
    }
    try{
        const user=await get_user_by_user_name(user_name);
        if(!user){
            return res.status(401).json({message:"Invalid credentials"});
        }
        const isMatch=await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.status(401).json({message:"Invalid credentials"});
        }

        const token=jwt.sign({user_id:user.user_id},process.env.JWT_SECRET,{expiresIn:'1h'});
    res.status(200).json({message:"Login successful",token:token,user: {user_id:user.user_id,user_name:user.user_name,contact_no:user.contact_no}});
    }

    catch(error){
        res.status(500).json({message:"error logging in",error:error.message});
    }
}
export { userLogin };

