import mongoose from "mongoose";
import User from "../models/User.js";

// @desc Purchase a course
// @route POST /purchaseCourse
// @access Private User
const purchaseCourse = async (req,res)=>{
    try {
        const {courseId} = req.body;
        const user = await User.findById(req.user.id);
        if(!user){
            return res.status(404).json({message:"User not found",success:false});
        }
        if(user.purchasedCourses.some(course => course._id.toString() === courseId.toString())){
            return res.status(400).json({message:"Course already purchased",success:false});
        }
        user.purchasedCourses.push(courseId);
        await user.save();
        res.status(200).json({message:"Course purchased successfully",success:true});
    } catch (error) {
        console.error(error);
        res.status(500).json({message:"Internal server error",success:false});
    }
}

export {purchaseCourse};
