import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "axios"
import Cookies from "js-cookie"
import { toast } from "react-toastify"


//addLesson
export const addLesson = createAsyncThunk("lessons/addLesson", async(form) => {
    try {
        const response = await axios.post(
            process.env.NEXT_PUBLIC_URL_API + "/lesson/addLesson",
            form,
            {
                headers: {
                    authorization: Cookies.get("token"),
                }
            }
        )
        toast.success("تم إضافة الدروس بنجاح")
        return response.data.lesson
    } catch (error) {
        toast.error(error.response?.data?.message || error.message);
        throw error.response?.data || error.message;
    }
})

//fetch Lessons
export const fetchLessons = createAsyncThunk("lessons/fetchLessons", async() => {
    try {
        const response = await axios.get(
            process.env.NEXT_PUBLIC_URL_API + "/lesson/getLessons",
            {
                headers: {
                    authorization: Cookies.get("token")
                }
            }
        )
        console.log("response"+response)
        return response.data.lessons || []
    } catch (error) {
        throw error.response?.data || error.message;
    }
})

//delete Lessons
export const deleteLesson = createAsyncThunk("lessons/deleteLesson", async(id) => {
    try {
        if(!id){
            throw new Error("No id provided")
        }
        const response = await axios.delete(
            process.env.NEXT_PUBLIC_URL_API + "/lesson/deleteLesson/" + id,
            {
                headers: {
                    authorization: Cookies.get("token")
                }
            }
        )
        toast.success("تم حذف الدروس بنجاح")
        return id;
    } catch (error) {
        toast.error(error.response?.data?.message || error.message);
        throw error.response?.data || error.message;
    }
})

//edit lesson
export const editLesson = createAsyncThunk(
    "lessons/editLesson",
    async ({ form, lessonId }, { rejectWithValue }) => {
      try {
        const response = await axios.put(`${process.env.NEXT_PUBLIC_URL_API}/lesson/updateLesson/${lessonId}`, form,
            {
                headers: {
                    authorization: Cookies.get("token")
                }
            }
        );
        console.log(response.data.lesson)
        toast.success("تم تعديل الدروس بنجاح")
        return response.data.lesson;
      } catch (error) {
        return rejectWithValue(error.response.data);
      }
    }
  );
  

const initialState = {
    lessons:[],
    lessonsLoading:false,
    lessonsError:null
}

const lessonsReducer = createSlice({
    name: "lessons",
    initialState,
    reducers: {
        
    },
    extraReducers: (builder) => {
        builder.addCase(addLesson.pending,(state)=>{
            state.lessonsLoading = true
            state.lessonsError = null
        })
        builder.addCase(addLesson.fulfilled,(state,action)=>{
            state.lessonsLoading = false
            state.lessons.push(action.payload)
        })
        builder.addCase(addLesson.rejected,(state,action)=>{
            state.lessonsLoading = false
            state.lessonsError = action.error.message
        })
        builder.addCase(fetchLessons.pending,(state)=>{
            state.lessonsLoading = true
            state.lessonsError = null
        })
        builder.addCase(fetchLessons.fulfilled,(state,action)=>{
            state.lessonsLoading = false
            state.lessons = action.payload
        })
        builder.addCase(fetchLessons.rejected,(state,action)=>{
            state.lessonsLoading = false
            state.lessonsError = action.error.message
        })
        builder.addCase(deleteLesson.pending,(state)=>{
            state.lessonsLoading = true
            state.lessonsError = null
        })
        builder.addCase(deleteLesson.fulfilled,(state,action)=>{
            state.lessonsLoading = false
            state.lessons = state.lessons.filter((lesson) => lesson._id !== action.payload)
        })
        builder.addCase(deleteLesson.rejected,(state,action)=>{
            state.lessonsLoading = false
            state.lessonsError = action.error.message
        })
        builder.addCase(editLesson.pending,(state)=>{
            state.lessonsLoading = true
            state.lessonsError = null
        })
        builder.addCase(editLesson.fulfilled,(state,action)=>{
            state.lessonsLoading = false
            const updateLesson = action.payload
            console.log(updateLesson)
            if (!updateLesson) return;
            state.lessons = state.lessons.map((lesson) => lesson._id === action.payload._id ?
            {...lesson,...action.payload} : lesson)
        })
        builder.addCase(editLesson.rejected,(state,action)=>{
            state.lessonsLoading = false
            state.lessonsError = action.error.message
        })
    }
})

export default lessonsReducer.reducer
