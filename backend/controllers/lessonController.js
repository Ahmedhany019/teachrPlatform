
import Lesson from "../models/Lesson.js";
import Course from "../models/Course.js";

const addLesson = async (req, res) => {
  try {
    const { title, description, duration, videoUrl, course } = req.body;

    if (!title || !description || !duration || !videoUrl || !course) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const foundCourse = await Course.findById(course);
    if (!foundCourse) {
      return res.status(404).json({ message: "Course not found" });
    }

    // إنشاء الدرس
    const lesson = new Lesson({ title, description, duration, videoUrl, course });
    await lesson.save();

    foundCourse.lessons.push(lesson._id);
    await foundCourse.save();

    // رجع نسخة كاملة بالـ populate
    const populatedLesson = await Lesson.findById(lesson._id).populate("course");

    res.status(201).json(populatedLesson);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
};
}

const getLessons = async (req, res) => {
    try {
        const lessons = await Lesson.find().populate("course");
        if(!lessons || lessons.length === 0){
            res.status(200).json({message:"No lessons found"})
        }
        return res.status(200).json({lessons,success:true})
    } catch (error) {
        return res.status(500).json({message:error.message,success:false})
    }
}

const deleteLesson = async (req, res) => {
    try {
        const lesson = await Lesson.findByIdAndDelete(req.params.id);
        if (!lesson) {
            return res.status(404).json({ message: "Lesson not found" });
        }
        const course = await Course.findById(lesson.course);
        if (!course) {
            return res.status(404).json({ message: "Course not found" });
        }
        course.lessons.pull(lesson._id);
        await course.save();
        return res.status(200).json({ message: "Lesson deleted successfully" });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}
  
const updateLesson = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, duration, videoUrl, course } = req.body;
        const lesson = await Lesson.findByIdAndUpdate(id, 
        { title, description, duration, videoUrl, course }, { new: true }).populate("course");
        if (!lesson) {
            return res.status(404).json({ message: "Lesson not found" });
        }
        return res.status(200).json({ lesson, success: true });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

export { addLesson, getLessons, deleteLesson, updateLesson };
