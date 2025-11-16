
const { configureStore } = require("@reduxjs/toolkit");
import authReducer from "./slices/auth"
import coursesReducer from "./slices/courses"
import userReducer from "./slices/user"
import lessonsReducer from "./slices/lessons"

const store = configureStore({
    reducer:{
        auth:authReducer,
        courses:coursesReducer,
        user:userReducer,
        lessons:lessonsReducer
    }
})

export default store