
import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    name: {
        type:String,
        required:true
    },
    level:{
        type:String,
        enum:["الصف الاول الثانوي","الصف الثاني الثانوي","الصف الثالث الثانوي"],
        required:true
    },
    department:{
        type:String,
        enum:["ادبي","علمي علوم","علمي رياضه"],
        required:true
    },
    email: {
        type:String,
        unique:true,
        required:true
    },
    password: {
        type:String,
        min:8,
        required:true
    },
    studentPhone:{
        type:Number,
        required:true,
        unique:true
    },
    parentPhone:{
        type:Number,
        required:true,
        unique:true
    },
    avatar:{
        type:String,
        default:"https://cdn-icons-png.flaticon.com/512/149/149071.png"
    },
    gender:{
        type:String,
        enum:["ذكر","انثي"],
        required:true
    },
    purchasedCourses: [
        {
          courseId: { type: mongoose.Schema.Types.ObjectId, ref: "Course" },
          purchaseDate: { type: Date, default: Date.now },
          expiresAt: Date,
          status: { type: String, enum: ["active", "expired"], default: "active" }
        }
      ],
    role: {
        type:String, 
        enum:["user","admin"], 
        default:"user"
    }
},{ timestamps: true });

const User = mongoose.model("User", UserSchema);

export default User;
