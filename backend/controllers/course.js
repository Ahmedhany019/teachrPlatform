import cloudinary from "../config/cloudinary.js";
import Course from "../models/Course.js";
import Lesson from "../models/Lesson.js";
import User from "../models/User.js";

// @desc Get all courses
// @route GET /allCourses
// @access Public
const getCourses = async(req, res) => {
    try {
        const courses = await Course.find().populate("lessons");
        if(!courses || courses.length === 0){
            return res.status(404).json({message:"No courses found",success:false})
        }
        return res.status(200).json({courses,success:true})
    } catch (error) {
        return res.status(500).json({message:error.message,success:false})
    }

}

// @desc Add a new course
// @route POST /addCourse
// @access Private Admin
const addCourse = async (req, res) => {
  try {
    let { title, description, price, level, department, lessons } = req.body;

    

    if (!req.file) {
      return res.status(400).json({ message: "Thumbnail is required" });
    }

    // تحويل البافر لـ Base64
    const base64Image = `data:${req.file.mimetype};base64,${req.file.buffer.toString(
      "base64"
    )}`;

    // رفع الصورة على Cloudinary
    const uploadResult = await cloudinary.uploader.upload(base64Image, {
      folder: "courses",
    });

    if (!uploadResult || !uploadResult.secure_url) {
      return res.status(500).json({ message: "Image upload failed" });
    }

    if (!title || !description || !price || !level || !department) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (description.length < 10) {
      return res
        .status(400)
        .json({ message: "Description must be at least 10 characters long" });
    }

    const isExist = await Course.findOne({ description });
    if (isExist) {
      return res.status(400).json({ message: "Course already exists" });
    }

    const course = await Course.create({
      title,
      description,
      price,
      level,
      department,
      thumbnail: uploadResult.secure_url,
      lessons,
    });

    return res.status(201).json({ course, success: true });
  } catch (error) {
    return res.status(500).json({ message: "Something went wronggggg"+error.message, success: false });
  }
}; 

// @desc Delete a course
// @route DELETE /deleteCourse/:id
// @access Private Admin
const deleteCourse = async (req, res) => {
  const { id } = req.params;
  try {
    const course = await Course.findByIdAndDelete(id);

    if (!course) {
      return res.status(404).json({ message: "Course not found", success: false });
    }

    // احذف كل الدروس المرتبطة بالكورس
    await Lesson.deleteMany({ course: id });

    return res.status(200).json({
      message: "Course deleted successfully",
      success: true,
      id: course._id, 
    });
  } catch (error) {
    return res.status(500).json({ message: error.message, success: false });
  }
};

// @desc Get purchased courses
// @route GET /purchasedCourses
// @access Private User
const getPurchasedCourses = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        if (!user) {
            return res.status(404).json({ message: "User not found",success:false });
        }
        const courses = await Course.find({ _id:user.purchasedCourses});
        return res.status(200).json({courses,success:true});
    } catch (error) {
        return res.status(500).json({ message: error.message,success:false });
    }
} 

// @desc Update course
// @route PUT /updateCourse/:id
// @access Private Admin
const updateCourse = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, price, level, department, lessons } = req.body;
        let thumbnail;
        if(req.file){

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
            folder: "courses",
          });
      
          if (!uploadResult || !uploadResult.secure_url) {
            return res.status(500).json({ message: "Image upload failed", success: false });
          }
      
          thumbnail = uploadResult.secure_url;
        }
        if(thumbnail){
          const oldThumbnail = await Course.findById(id);
          if (oldThumbnail.thumbnail) {
            await cloudinary.uploader.destroy(oldThumbnail.thumbnail.split("/").pop());
          }
        }

        const course = await Course.findByIdAndUpdate(id, {
            title,
            description,
            price,
            level,
            department,
            lessons,
            thumbnail,
        },
        { new: true });

        if (!course) {
            return res.status(404).json({ message: "Course not found", success: false });
        }

        return res.status(200).json({ course, success: true });
    } catch (error) {
        return res.status(500).json({ message: error.message, success: false });
    }
}

export {getCourses, addCourse,deleteCourse, getPurchasedCourses,updateCourse};
