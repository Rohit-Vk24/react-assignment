
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams, Link } from 'react-router-dom'
import { fetchProductById } from '../store/productsSlice.js'
import { addToCart } from '../store/cartSlice.js'

export default function ProductDetail(){
  const { id } = useParams()
  const dispatch = useDispatch()
  const product = useSelector(s=>s.products.entities[id])
  const [qty, setQty] = useState(1)
  const [status, setStatus] = useState(product ? 'loaded' : 'loading')
  const [error, setError] = useState(null)

  useEffect(()=>{
    let done=false
    async function run(){
      if(product){ setStatus('loaded'); return }
      try{
        setStatus('loading')
        await dispatch(fetchProductById(id)).unwrap()
        if(!done) setStatus('loaded')
      }catch(e){
        if(!done){ setError(e); setStatus('error')}
      }
    }
    run()
    return ()=>{ done=true }
  }, [id])

  if(status==='loading') return <div className="container"><p className="muted">Loading product…</p></div>
  if(status==='error') return <div className="container"><p>Could not load product.</p></div>
  if(!product) return null

  function add(){
    dispatch(addToCart({ id: product.id, product, quantity: qty }))
    alert('Added to cart')
  }

  return (
    <div className="container card">
      <div className="row" style={{alignItems:'flex-start'}}>
        <div style={{flex:1}}>
          <img className="thumb" style={{height:320}} src={product.image} alt={product.title} />
        </div>
        <div style={{flex:2}}>
          <Link className="link" to="/">← Back</Link>
          <h2 style={{margin:'8px 0 4px'}}>{product.title}</h2>
          <div className="muted" style={{marginBottom:8}}>{product.category}</div>
          <div className="price" style={{fontSize:24}}>${product.price.toFixed(2)}</div>
          <div className="hr"></div>
          <p>{product.description}</p>
          <div className="row" style={{marginTop:12}}>
            <label>Qty</label>
            <select className="qty" value={qty} onChange={e=>setQty(Number(e.target.value))}>
              {Array.from({length:5}, (_,i)=>i+1).map(n=>(<option key={n} value={n}>{n}</option>))}
            </select>
            <button className="btn" onClick={add}>Add to Cart</button>
          </div>
        </div>
      </div>
    </div>
  )
}
