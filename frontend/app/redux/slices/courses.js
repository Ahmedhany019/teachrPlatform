import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import Cookies from "js-cookie";
import { toast } from "react-toastify";

// Fetch all courses
export const fetchCourses = createAsyncThunk("courses/fetchCourses", async () => {
  try {
    const response = await axios.get(
      process.env.NEXT_PUBLIC_URL_API + "/course/allCourses"
    );

    if (!response.data.success) {
      return { courses: [] }; 
    }

    return { courses: response.data.courses || [] }; 
  } catch (error) {
    return { courses: [] }; 
  }
});

// Fetch user purchased courses
  export const fetchUserCourses = createAsyncThunk("courses/fetchUserCourses",async()=>{
    try {
      const response = await axios.get(process.env.NEXT_PUBLIC_URL_API + "/course/purchasedCourses",{
        headers:{
          authorization:Cookies.get("token")
        }
      })
      return response.data
    } catch (error) {
      return error
    }
  })

// Delete course
  export const deleteCourse = createAsyncThunk("courses/deleteCourse",async(id)=>{
    try {
      const response = await axios.delete(process.env.NEXT_PUBLIC_URL_API + "/course/deleteCourse/"+id,{
        headers:{
          authorization:Cookies.get("token")
        }
      })
      toast.success("تم حذف الكورس بنجاح")
      return id;
    } catch (error) {
      return error
    }
  })

// Add course
  export const addCourse = createAsyncThunk("courses/addCourse", async(formData) => {
    try {
      const response = await axios.post(
        process.env.NEXT_PUBLIC_URL_API + "/course/addCourse",
        formData,
        {
          headers: {
            authorization: Cookies.get("token"),
            'Content-Type': 'multipart/form-data' 
          }
        }
      )
      toast.success("تم إضافة الكورس بنجاح")
      return response.data.courses
    } catch (error) {
      console.error("Error details:", error.response?.data); 
      toast.error(error.response?.data?.message || error.message);
      throw error.response?.data || error.message;
    }
  })

// Edit course
  export const editCourse = createAsyncThunk("courses/editCourse", async({formData,courseId}) => {
    try {
      const response = await axios.put(
        process.env.NEXT_PUBLIC_URL_API + "/course/updateCourse/"+courseId,
        formData,
        {
          headers: {
            authorization: Cookies.get("token"),
            'Content-Type': 'multipart/form-data' 
          }
        }
      )
      toast.success("تم تعديل الكورس بنجاح")
      return response.data.course
    } catch (error) {
      console.error("Error details:", error.response?.data); 
      toast.error(error.response?.data?.message || error.message);
      throw error.response?.data || error.message;
    }
  })

const initialState = {
    courses:[],
    userCourses:[],
    coursesLoading:false,
    userCoursesLoading:false,
    coursesError:null,
    userCoursesError:null,
    completedCount:0
}


  const coursesReducer = createSlice({
    name: "courses",
    initialState,
    reducers: {
      
    },
    extraReducers: (builder) => {
        builder.addCase(fetchCourses.pending,(state)=>{
            state.coursesLoading = true
            state.coursesError = null
        })
        builder.addCase(fetchCourses.fulfilled,(state,action)=>{
            state.coursesLoading = false
            state.courses = action.payload.courses || []

        })
        builder.addCase(fetchCourses.rejected,(state,action)=>{
            state.coursesLoading = false
            state.coursesError = action.error.message
        })
        builder.addCase(fetchUserCourses.pending,(state)=>{
            state.userCoursesLoading = true
            state.userCoursesError = null
        })
        builder.addCase(fetchUserCourses.fulfilled,(state,action)=>{
            state.userCoursesLoading = false
            state.userCourses = action.payload.courses || []
        })
        builder.addCase(fetchUserCourses.rejected,(state,action)=>{
            state.userCoursesLoading = false
            state.userCoursesError = action.error.message
        })
        builder.addCase(deleteCourse.pending,(state)=>{
            state.coursesLoading = true
            state.coursesError = null
        })
        builder.addCase(deleteCourse.fulfilled,(state,action)=>{
            state.coursesLoading = false
            state.courses = state.courses.filter( (course) => course._id !== action.payload.id)
        })
        builder.addCase(deleteCourse.rejected,(state,action)=>{
            state.coursesLoading = false
            state.coursesError = action.error.message
        })
        builder.addCase(addCourse.pending,(state)=>{
            state.coursesLoading = true
            state.coursesError = null
        })
        builder.addCase(addCourse.fulfilled,(state,action)=>{
            state.coursesLoading = false
            if (action.payload) {
              state.courses.push(action.payload)
            }
        })
        builder.addCase(addCourse.rejected,(state,action)=>{
            state.coursesLoading = false
            state.coursesError = action.error.message
        })
        .addCase(editCourse.fulfilled, (state, action) => {
          state.coursesLoading = false;
          const updatedCourse = action.payload;
          if (!updatedCourse) return;
      
          const index = state.courses.findIndex(course => course._id === updatedCourse._id);
          if (index !== -1) {
            state.courses[index] = updatedCourse;
          }
        })
        builder.addCase(editCourse.rejected, (state, action) => {
          state.coursesLoading = false;
          state.coursesError = action.error.message;
        })
        builder.addCase(editCourse.pending, (state) => {
          state.coursesLoading = true;
          state.coursesError = null;
        })
    }
  });
  
export default coursesReducer.reducer
