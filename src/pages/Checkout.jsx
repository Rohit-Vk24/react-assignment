
import { useSelector, useDispatch } from 'react-redux'
import { clearCart } from '../store/cartSlice.js'
import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Checkout(){
  const { items } = useSelector(s=>s.cart)
  const dispatch = useDispatch()
  const total = items.reduce((a,b)=> a + b.product.price * b.quantity, 0)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [addr, setAddr] = useState('')
  const [done, setDone] = useState(false)
  const [errors, setErrors] = useState({})

  function validate(){
    const e = {}
    if(!name.trim()) e.name = 'Name is required'
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) e.email = 'Valid email required'
    if(addr.trim().length < 6) e.addr = 'Address too short'
    setErrors(e)
    return Object.keys(e).length===0
  }

  function placeOrder(){
    if(!validate()) return
    dispatch(clearCart())
    setDone(true)
  }

  if(done){
    return (
      <div className="container card">
        <h2>Order Confirmed 🎉</h2>
        <p>Thanks {name}! Your order has been placed successfully.</p>
        <Link className="btn" to="/">Back to Home</Link>
      </div>
    )
  }

  if(items.length===0){
    return <div className="container"><p>No items to checkout. <Link className="link" to="/">Browse products</Link></p></div>
  }

  return (
    <div className="container grid" style={{gridTemplateColumns:'2fr 1fr', gap:16}}>
      <div className="card">
        <h3>Shipping Details</h3>
        <div className="row"><input placeholder="Full name" value={name} onChange={e=>setName(e.target.value)} /></div>
        {errors.name && <div className="muted">{errors.name}</div>}
        <div className="row" style={{marginTop:8}}><input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} /></div>
        {errors.email && <div className="muted">{errors.email}</div>}
        <div className="row" style={{marginTop:8}}><textarea style={{width:'100%', minHeight:100}} placeholder="Address" value={addr} onChange={e=>setAddr(e.target.value)} /></div>
        {errors.addr && <div className="muted">{errors.addr}</div>}
        <div style={{marginTop:12}}>
          <button className="btn" onClick={placeOrder}>Place Order</button>
        </div>
      </div>
      <div className="card">
        <h3>Order Summary</h3>
        {items.map(it=>(
          <div key={it.id} className="row" style={{justifyContent:'space-between', marginBottom:6}}>
            <div>{it.product.title} × {it.quantity}</div>
            <div>${(it.product.price * it.quantity).toFixed(2)}</div>
          </div>
        ))}
        <div className="hr"></div>
        <div className="row" style={{justifyContent:'space-between'}}>
          <div>Total</div>
          <div className="price">${total.toFixed(2)}</div>
        </div>
      </div>
    </div>
  )
}
