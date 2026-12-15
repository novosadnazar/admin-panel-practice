import { createSlice, type PayloadAction, nanoid } from "@reduxjs/toolkit";

import type { Items, Item } from "../../types";

const itemsSlice = createSlice({
  name: "items",
  initialState: {
    searchString: "",
    items: [] as Items,
  },
  reducers: {
    setSearchString: (state, action: PayloadAction<string>) => {
      state.searchString = action.payload;
    },
    addItem: (state, action: PayloadAction<Item>) => {
      state.items.push({
        name: action.payload.name,
        price: action.payload.price,
        amount: action.payload.amount,
        id: nanoid(), 
      });
    },
    removeItem: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(
        // ми фільтруємо масив елементів, щоб видалити елемент із тим ідентифікатором, який хочемо прибрати
        // ми використовуємо метод filter, щоб створити новий масив, що містить усі елементи, ідентифікатори яких не збігаються з тим, який ми хочемо видалити
        (item: Item) => item.id !== action.payload,
      );
    },
  },
});

export const { setSearchString, addItem, removeItem } = itemsSlice.actions;
export const itemsReducer = itemsSlice.reducer; 
