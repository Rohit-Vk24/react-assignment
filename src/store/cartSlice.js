
import { createSlice } from '@reduxjs/toolkit'

const persisted = JSON.parse(localStorage.getItem('cart') || '{"items":[]}')

const slice = createSlice({
  name: 'cart',
  initialState: {
    items: persisted.items
  },
  reducers: {
    addToCart: (state, action)=>{
      const { id, product, quantity } = action.payload
      const existing = state.items.find(i=>i.id===id)
      if(existing){
        existing.quantity = Math.min(10, existing.quantity + quantity)
      }else{
        state.items.push({ id, product, quantity })
      }
      localStorage.setItem('cart', JSON.stringify({items: state.items}))
    },
    removeFromCart: (state, action)=>{
      const id = action.payload
      state.items = state.items.filter(i=>i.id!==id)
      localStorage.setItem('cart', JSON.stringify({items: state.items}))
    },
    setQuantity: (state, action)=>{
      const { id, quantity } = action.payload
      const item = state.items.find(i=>i.id===id)
      if(item){
        item.quantity = quantity
        localStorage.setItem('cart', JSON.stringify({items: state.items}))
      }
    },
    clearCart: (state)=>{
      state.items = []
      localStorage.setItem('cart', JSON.stringify({items: state.items}))
    }
  }
})

export const { addToCart, removeFromCart, setQuantity, clearCart } = slice.actions
export default slice.reducer
