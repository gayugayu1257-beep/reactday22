import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../features/counterSlice";
import themeReducer from "../features/themeSlice";
import userReducer from "../features/userSlice";
import todoReducer from "../features/todoSlice";

const store = configureStore({
  reducer:{
    counter: counterReducer,
    theme: themeReducer,
    user: userReducer,
    todos: todoReducer
  }
});

export default store;

