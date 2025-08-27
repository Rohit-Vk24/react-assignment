
import { useSelector, useDispatch } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { removeFromCart, setQuantity } from '../store/cartSlice.js'

export default function Cart(){
  const { items } = useSelector(s=>s.cart)
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const total = items.reduce((a,b)=> a + b.product.price * b.quantity, 0)

  function onQty(id, q){
    dispatch(setQuantity({ id, quantity: Number(q) }))
  }

  if(items.length===0){
    return <div className="container"><p>Your cart is empty. <Link className="link" to="/">Shop now</Link></p></div>
  }

  return (
    <div className="container">
      <h2>Shopping Cart</h2>
      <div className="grid" style={{gridTemplateColumns:'2fr 1fr'}}>
        <div className="card">
          {items.map(it=>(
            <div key={it.id} className="row" style={{marginBottom:12}}>
              <img src={it.product.image} alt={it.product.title} style={{width:72, height:72, objectFit:'contain', background:'#0e1016', borderRadius:10}} />
              <div className="grow">
                <div>{it.product.title}</div>
                <div className="muted">Unit: ${it.product.price.toFixed(2)}</div>
              </div>
              <select className="qty" value={it.quantity} onChange={e=>onQty(it.id, e.target.value)}>
                {Array.from({length:10}, (_,i)=>i+1).map(n=>(<option key={n} value={n}>{n}</option>))}
              </select>
              <div style={{width:100, textAlign:'right'}}>${(it.product.price * it.quantity).toFixed(2)}</div>
              <button className="btn" onClick={()=>dispatch(removeFromCart(it.id))}>Remove</button>
            </div>
          ))}
        </div>
        <div className="card">
          <h3>Summary</h3>
          <div className="row" style={{justifyContent:'space-between'}}>
            <div>Grand Total</div>
            <div className="price">${total.toFixed(2)}</div>
          </div>
          <div className="hr"></div>
          <button className="btn" onClick={()=>navigate('/checkout')}>Proceed to Checkout</button>
        </div>
      </div>
    </div>
  )
}
