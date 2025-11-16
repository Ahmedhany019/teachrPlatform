import mongoose from "mongoose";


const courseSchema = new mongoose.Schema({
    level: { 
        type: String, 
        enum: ["الصف الاول الثانوي", "الصف الثاني الثانوي", "الصف الثالث الثانوي"], 
        required: true 
    }, 
    department:{
        type:String,
        enum:["ادبي","علمي علوم","علمي رياضه"],
        required:true
    },
    thumbnail:{
        type:String,
        required:true
    },
    lessons:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Lesson"
    }],
    title: {
        type:String,
        required:true
    },
    description: {
        type:String,
        required:true,
        unique:true
    },
    price: {
        type:Number,
        required:true
    },
    purchasedCourses:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    }],
    createdAt: { type: Date, default: Date.now },
}, { timestamps: true })

const Course = mongoose.model("Course", courseSchema);

export default Course;
