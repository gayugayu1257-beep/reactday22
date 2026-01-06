import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name:"counter",
  initialState:{
    value:0,
    history:[]
  },

  reducers:{
    increment:(state)=>{
      if(state.value < 10){
        state.value++;
        state.history.unshift(state.value);
        state.history = state.history.slice(0,5);
      }
    },
    decrement:(state)=>{
      if(state.value > 0){
        state.value--;
        state.history.unshift(state.value);
        state.history = state.history.slice(0,5);
      }
    },
    reset:(state)=>{
      state.value = 0;
    },
    incrementByAmount:(state, action)=>{
      state.value += action.payload;
    },
    incrementIfOdd:(state)=>{
      if(state.value % 2 !== 0){
        state.value++;
      }
    }
  }
});

export const {
  increment,
  decrement,
  reset,
  incrementByAmount,
  incrementIfOdd
} = counterSlice.actions;

export default counterSlice.reducer;
