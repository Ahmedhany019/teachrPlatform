import User from "../models/User.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import cloudinary from "../config/cloudinary.js";

/*
    @desc Register a new user
    @route POST /auth/register
    @access Public
*/
const register = async (req, res) => {
    try {
        const {email,password,name,studentPhone,parentPhone,level,department,gender} = req.body;
        if(!email || !password || !name){
            return res.status(400).json({message:"All fields are required",success:false})
        }
        const user = await User.findOne({email})
        if(user){
            return res.status(400).json({message:"Email already exists",success:false})
        }
        if(password.length<8){
            return res.status(400).json({message:"Password must be at least 8 characters long",success:false})
        }
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password,salt)
        const newUser = await User.create({email,password:hashedPassword,name,studentPhone,parentPhone,level,department,gender,role:"user"})
        const token = jwt.sign({id:newUser._id,role:newUser.role},process.env.JWT_SECRET,{expiresIn:"1h"})
        return res.json({token,newUser: {
          _id: newUser._id,
          name: newUser.name,
          email: newUser.email,
          role: newUser.role,
        },message:"Register successfully",success:true})
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:"Something went wrong",success:false})
    }
};

/*
    @desc Login a user
    @route POST /auth/login
    @access Public
*/
const login = async (req, res) => {
    try {
        let {email,password} = req.body;
        if(!email || !password){
            return res.status(400).json({message:"All fields are required",success:false})
        }
        const user = await User.findOne({email})
        if(!user){
            return res.status(400).json({message:"Invalid email or password",success:false})
        }
        const isMatch = await bcrypt.compare(password,user.password) 
        if(!isMatch){
            return res.status(400).json({message:"Invalid email or password",success:false})
        }
        const token = jwt.sign({id:user._id,role:user.role},process.env.JWT_SECRET,{expiresIn:"1h"})
        return res.json({token,user: {
          _id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },message:"Login successfully",success:true})
    } catch (error) {
        return res.status(500).json({message:"Something went wrong",success:false})
    }
};

/*
    @desc Get all users
    @route GET /allUsers
    @access Private Admin
*/
const getAllUsers = async (req,res)=>{
    try {
        const users = await User.find().select("-password");
        if (!users) {
            return res.status(404).json({ success: false, message: "Users not found" });
        }
        res.status(200).json({success:true,users})
    } catch (error) {
        res.status(500).json({success:false, message:error.message})
    }
}

/*
    @desc Get user
    @route GET /me
    @access Private
*/
const getUser = async (req,res)=>{
    try {
        const userId = req.user.id;
        if (!userId) {
            return res.status(400).json({ success: false, message: "userId is required" });
        }
        const user = await User.findById(userId).select("-password").populate("purchasedCourses")
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }
        res.status(200).json({success:true,user})
    } catch (error) {
        res.status(500).json({success:false, message:error.message})
    }
}

/*
    @desc Update user
    @route PUT /updateUser
    @access Private
*/
const updateUser = async (req,res)=>{
    try {
        const userId = req.user.id;
        const { name, studentPhone, parentPhone, gender, password,email } = req.body;
      
        if (!userId) {
          return res.status(400).json({ success: false, message: "userId is required" });
        }
      
        let avatarUrl; // عشان نخزن اللينك بتاع الصورة
        if (req.file) {
          const MAX_SIZE = 2 * 1024 * 1024; // 2MB
          if (req.file.size > MAX_SIZE) {
            return res.status(400).json({
              success: false,
              message: "حجم الصورة كبير جدًا، المسموح به 2 ميجابايت فقط.",
            });
          }
          const base64Image = `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`;
          
          // رفع الصورة على Cloudinary
          const uploadResult = await cloudinary.uploader.upload(base64Image, {
            folder: "avatars",
          });
      
          if (!uploadResult || !uploadResult.secure_url) {
            return res.status(500).json({ message: "Image upload failed", success: false });
          }
      
          avatarUrl = uploadResult.secure_url;
        }

        if (avatarUrl) {
          const oldAvatar = await User.findById(userId);
          if (oldAvatar.avatar) {
            await cloudinary.uploader.destroy(oldAvatar.avatar.split("/").pop());
          }
        }
      
        let hashedPassword;
        if (password) {
          const salt = await bcrypt.genSalt(10);
          hashedPassword = await bcrypt.hash(password, salt);
        }
      
        const updateData = {
          name,
          studentPhone,
          parentPhone,
          gender,
          email,
        };
      
        if (avatarUrl) updateData.avatar = avatarUrl;
        if (hashedPassword) updateData.password = hashedPassword;
      
        const user = await User.findByIdAndUpdate(
          userId,
          { $set: updateData },
          { new: true }
        );
      
        if (!user) {
          return res.status(404).json({ success: false, message: "User not found" });
        }
      
        res.status(200).json({ success: true, user });
      } catch (error) {
        res.status(500).json({ success: false, message: error.message });
      }
      
}

/*
    @desc Delete user
    @route DELETE /deleteUser/:id
    @access Private Admin
*/
const deleteUser = async (req,res)=>{
  try {
    const {id} = req.params;
    if (!id) {
      return res.status(400).json({ success: false, message: "userId is required" });
    }
    const user = await User.findByIdAndDelete(id);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    res.status(200).json({ success: true, message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

/*
    @desc Add user
    @route POST /addUser
    @access Private Admin
*/
const addUser = async (req,res)=>{
  try {
    const {name,email,password,studentPhone,parentPhone,level,department,gender} = req.body;
    if (!name || !email || !password || !studentPhone || !parentPhone || !level || !department || !gender) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }
    const user = await User.findOne({email});
    if (user) {
      return res.status(400).json({ success: false, message: "User already exists" });
    }
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password,salt);
    const newUser = await User.create({name,email,password:hashedPassword,studentPhone,parentPhone,level,department,gender,role:"user"});
    res.status(201).json({ success: true, newUser });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}
export { register, login,getUser,updateUser,getAllUsers,deleteUser ,addUser};
