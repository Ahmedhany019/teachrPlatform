import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Cookies from "js-cookie";
import axios from "axios";
import { toast } from "react-toastify";

export const fetchUser = createAsyncThunk("user/fetchUser", async () => {
  try {
    const token = Cookies.get("token");
    const response = await axios.get(process.env.NEXT_PUBLIC_URL_API + "/user/me", {
      headers: {
        authorization: token,
      },
    });
    return response.data.user;
  } catch (error) {
    console.error("Error fetching user:", error);
    throw error;
  }
});

export const subscribeCourse = createAsyncThunk("user/subscribeCourse", async (courseId) => {
  try {
    const token = Cookies.get("token");
    const response = await axios.post(process.env.NEXT_PUBLIC_URL_API + "/course/purchaseCourse", {courseId}, {
      headers: {
        authorization: token,
      },
    });
    if(!response.data.success){
      return toast.error(response.data.message);
    }
    return response.data;
  } catch (error) {
    toast.error(error.response.data.message);
    throw error;
  }
});

export const updateUser = createAsyncThunk("user/updateUser", async (user) => {
    try {
      const token = Cookies.get("token");
      const response = await axios.put(process.env.NEXT_PUBLIC_URL_API + "/user/updateUser", user,{
        headers: {
          authorization: token,
        },
      })
      if(!response.data.success){
        return toast.error(response.data.message);
      }
      return response.data;
    } catch (error) {
      toast.error(error.response.data.message);
      throw error;
    }
});

export const getAllUsers = createAsyncThunk("user/getAllUsers", async () => {
    try {
      const token = Cookies.get("token");
      const response = await axios.get(process.env.NEXT_PUBLIC_URL_API + "/user/allUsers", {
        headers: {
          authorization: token,
        },
      })
      if(!response.data.success){
        return toast.error(response.data.message);
      }
      return response.data.users;
    } catch (error) {
      toast.error(error.response.data.message);
      throw error;
    }
});

export const deleteUser = createAsyncThunk("user/deleteUser", async (id) => {
    try {
      const token = Cookies.get("token");
      const response = await axios.delete(process.env.NEXT_PUBLIC_URL_API + "/user/deleteUser/" + id, {
        headers: {
          authorization: token,
        },
      })
      toast.success("تم حذف الطالب بنجاح")
      if(!response.data.success){
        return toast.error(response.data.message);
      }
      return id;
    } catch (error) {
      toast.error(error.response.data.message);
      throw error;
    }
})

export const addUser = createAsyncThunk("user/addUser", async (user) => {
    try {
      const token = Cookies.get("token");
      const response = await axios.post(process.env.NEXT_PUBLIC_URL_API + "/user/addUser", user,{
        headers: {
          authorization: token,
        },
      })
      toast.success("تم إضافة الطالب بنجاح")
      if(!response.data.success){
        return toast.error(response.data.message);
      }
      return response.data;
    } catch (error) {
      toast.error(error.response.data.message);
      throw error;
    }
})

const userSlice = createSlice({
  name: "user",
  initialState: {
    user: {},
    users: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(fetchUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });      
      builder.addCase(updateUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(updateUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
    builder.addCase(getAllUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(getAllUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
      builder.addCase(deleteUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.loading = false;
        state.users = state.users.filter((user) => user._id !== action.payload);
      })
      .addCase(deleteUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
      builder.addCase(addUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addUser.fulfilled, (state, action) => {
        state.loading = false;
        state.users = [...state.users, action.payload];
      })
      .addCase(addUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default userSlice.reducer;
