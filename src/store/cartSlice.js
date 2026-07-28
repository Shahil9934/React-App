import {createSlice} from '@reduxjs/toolkit'

const cartSlice = createSlice({
    initialState : [],
    name : 'cart',

    reducers : {

       add(state, action){
  const existingItem = state.find(
    (item) => item.id === action.payload.id
  );

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    state.push({
      ...action.payload,
      quantity: 1,
    });
  }
},

        remove(state, action){
  const item = state.find((p) => p.id === action.payload);

  if (item) {
    if (item.quantity > 1) {
      item.quantity -= 1;
    } else {
      return state.filter((p) => p.id !== action.payload);
    }
  }
},
    }

})

export const {add,remove} = cartSlice.actions;

export default cartSlice.reducer;