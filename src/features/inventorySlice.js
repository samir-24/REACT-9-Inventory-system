import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { db } from "../../src/firebase/firebase";
import { ref, push, set, onValue, update, remove } from "firebase/database";

// Fetch
export const fetchProducts = createAsyncThunk("fetch", async () => {
  return new Promise((resolve) => {
    const dbRef = ref(db, "products");
    onValue(dbRef, (snapshot) => {
      const data = snapshot.val() || {};
      const list = Object.keys(data).map(id => ({ id, ...data[id] }));
      resolve(list);
    });
  });
});

// Add
export const addProduct = createAsyncThunk("add", async (product) => {
  const newRef = push(ref(db, "products"));
  await set(newRef, product);
  return { id: newRef.key, ...product };
});

// Delete
export const deleteProduct = createAsyncThunk("delete", async (id) => {
  await remove(ref(db, `products/${id}`));
  return id;
});

const slice = createSlice({
  name: "inventory",
  initialState: {
    products: [],
    loading: false,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.products = action.payload;
      })
      .addCase(addProduct.fulfilled, (state, action) => {
        state.products.push(action.payload);
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.products = state.products.filter(p => p.id !== action.payload);
      });
  },
});

export default slice.reducer;