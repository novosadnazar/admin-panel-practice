import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

const itemFromSlice = createSlice({
  name: "itemForm",
  initialState: {
    id: "",
    name: "",
    price: undefined as number | undefined,
    amount: undefined as number | undefined,
    },
  
  reducers: {
    setItemName: (state, action: PayloadAction<string>) => {
      // PayloadAction — це тип, що описує об’єкт дії,
      // який надсилається до редьюсера. Він має властивість type та властивість payload.
      state.name = action.payload;
    },
  
    
  setItemPrice: (state, action: PayloadAction<number | undefined>) => {
      console.log("setitemPrice action payload:", action.payload); // ми можемо змінювати стан безпосередньо завдяки immer.js
      // immer.js — це бібліотека, яка дозволяє писати незмінний (immutable) код у стилі, що передбачає зміни (mutable).
      // Вона використовується за замовчуванням у Redux Toolkit.
      state.price = action.payload;
    },

    setItemAmount: (state, action: PayloadAction<number | undefined>) => {
      state.amount = action.payload
    }
  }
});


export const { setItemName, setItemPrice, setItemAmount } = itemFromSlice.actions; // Redux Toolkit згенерує екшени на основі редюсерів
export const itemFormReducer = itemFromSlice.reducer;// редьюсер буде згенерований Redux Toolkit на основі слайсу