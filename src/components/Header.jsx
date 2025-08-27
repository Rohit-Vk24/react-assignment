
import { NavLink, useNavigate, useSearchParams } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useEffect, useState } from 'react'

export default function Header(){
  const count = useSelector(s => s.cart.items.reduce((a,b)=>a+b.quantity,0))
  const navigate = useNavigate()
  const [q, setQ] = useState('')
  const [params, setParams] = useSearchParams()
  useEffect(()=>{
    setQ(params.get('q') || '')
  }, [params])

  function onSubmit(e){
    e.preventDefault()
    const next = new URLSearchParams(params)
    if(q) next.set('q', q); else next.delete('q')
    setParams(next, { replace:true })
    navigate('/')
  }

  return (
    <header className="header">
      <div className="container" style={{display:'flex', gap:16, alignItems:'center', padding:'12px 0'}}>
        <NavLink to="/" style={{fontWeight:800, letterSpacing:.3}}>Mini Shop</NavLink>

        <form onSubmit={onSubmit} className="row grow">
          <input
            placeholder="Search products…"
            value={q}
            onChange={e=>setQ(e.target.value)}
            aria-label="Search products"
          />
        </form>

        <NavLink to="/cart" className="row" aria-label="Cart">
          <span>Cart</span>
          <span className="badge">{count}</span>
        </NavLink>
      </div>
    </header>
  )
}
