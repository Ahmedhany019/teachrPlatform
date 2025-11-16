
import mongoose from "mongoose";


const lessonSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    duration: {
        type: String,
    },
    videoUrl: {
        type: String,
        required: true
    },
    course: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Course"
    },
    
}, { timestamps: true })

const Lesson = mongoose.model("Lesson", lessonSchema);

export default Lesson;
