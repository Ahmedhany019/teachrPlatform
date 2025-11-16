import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import Cookies from "js-cookie";
import { toast } from "react-toastify";

// login thunk
export const loginApi = createAsyncThunk(
  "auth/login",
  async ({ form, router }, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        process.env.NEXT_PUBLIC_URL_API + "/user/login",
        form
      );
      if (response.data.success) {
        Cookies.set("token", response.data.token, { expires: 7 });
        Cookies.set("role", response.data.user.role);
        if(response.data.user.role === "user"){
          router.push("/students");
        }else{
          router.push("/teacher");
        }
        toast.success(response.data.message);

        return {
          user: response.data.user,
          token: response.data.token,
        };
      } else {
        toast.error(response.data.message);
        return rejectWithValue(response.data.message);
      }
    } catch (error) {
      const msg = error.response?.data?.message || error.message;
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

// register thunk
export const registerApi = createAsyncThunk(
  "auth/register",
  async ({ form, router }, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        process.env.NEXT_PUBLIC_URL_API + "/user/register",
        form
      );
      
      if (response.data.success) {
        Cookies.set("token", response.data.token, { expires: 7 });
        Cookies.set("role", response.data.newUser.role, { expires: 7 });
        if (response.data.newUser.role === "user") {
          router.push("/students");
        } else {
          router.push("/teacher");
        }
      
        toast.success(response.data.message);

        return {
          user: response.data.newUser,
          token: response.data.token,
        };
      } else {
        toast.error(response.data.message);
        return rejectWithValue(response.data.message);
      }
    } catch (error) {
      const msg = error.response?.data?.message || error.message;
      toast.error(msg);
      return rejectWithValue(msg);
    }
  }
);

const initialState = {
  user: null,
  token: null,
  loading: false,
  error: null,
};

const authReducer = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      Cookies.remove("token");
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginApi.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginApi.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
      })
      .addCase(loginApi.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(registerApi.fulfilled, (state, action) => {
        state.user = action.payload.user;
        state.token = action.payload.token;
      });
  },
});

export default authReducer.reducer;
export const { logout } = authReducer.actions;
