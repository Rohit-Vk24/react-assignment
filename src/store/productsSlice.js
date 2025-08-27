
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

const API = 'https://fakestoreapi.com'

export const fetchProducts = createAsyncThunk('products/list', async ()=>{
  const res = await fetch(`${API}/products`)
  if(!res.ok) throw new Error('Failed to load products')
  return res.json()
})

export const fetchCategories = createAsyncThunk('products/categories', async ()=>{
  const res = await fetch(`${API}/products/categories`)
  if(!res.ok) throw new Error('Failed to load categories')
  return res.json()
})

export const fetchProductById = createAsyncThunk('products/detail', async (id)=>{
  const res = await fetch(`${API}/products/${id}`)
  if(!res.ok) throw new Error('Failed to load product')
  return res.json()
})

const initialState = {
  entities: {},      // by id
  list: [],
  categories: [],
  status: 'idle',
  error: null
}

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchProducts.pending, (state)=>{ state.status='loading'; state.error=null })
      .addCase(fetchProducts.fulfilled, (state, action)=>{
        state.status='succeeded'
        state.list = action.payload.map(p=>p.id)
        for(const p of action.payload){ state.entities[p.id]=p }
      })
      .addCase(fetchProducts.rejected, (state, action)=>{
        state.status='failed'; state.error=action.error.message
      })
      .addCase(fetchCategories.fulfilled, (state, action)=>{
        state.categories = action.payload
      })
      .addCase(fetchProductById.fulfilled, (state, action)=>{
        state.entities[action.payload.id] = action.payload
      })
  }
})

export default productsSlice.reducer
