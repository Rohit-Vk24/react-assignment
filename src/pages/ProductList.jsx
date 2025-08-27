
import { useDispatch, useSelector } from 'react-redux'
import { useEffect, useMemo, useState } from 'react'
import { fetchProducts, fetchCategories } from '../store/productsSlice.js'
import { Link, useSearchParams } from 'react-router-dom'

export default function ProductList(){
  const dispatch = useDispatch()
  const { list, entities, categories, status, error } = useSelector(s=>s.products)
  const [params, setParams] = useSearchParams()
  const q = (params.get('q')||'').toLowerCase()
  const cat = params.get('category')||'all'

  useEffect(()=>{
    if(status==='idle'){ dispatch(fetchProducts()) }
    if(categories.length===0){ dispatch(fetchCategories()) }
  }, [status, dispatch])

  const products = useMemo(()=> list.map(id=>entities[id]).filter(Boolean), [list, entities])
  const filtered = useMemo(()=>{
    return products.filter(p=>{
      const matchQ = q ? p.title.toLowerCase().includes(q) : true
      const matchC = cat==='all' ? true : p.category===cat
      return matchQ && matchC
    })
  }, [products, q, cat])

  function onSelectCategory(e){
    const next = new URLSearchParams(params)
    const v = e.target.value
    if(v==='all') next.delete('category'); else next.set('category', v)
    setParams(next, { replace:true })
  }

  if(status==='loading' && products.length===0){
    return <div className="container"><p className="muted">Loading products…</p></div>
  }
  if(error){
    return <div className="container"><p>Failed to load products. <span className="muted">{String(error)}</span></p></div>
  }

  return (
    <div className="container">
      <div className="row" style={{margin:'12px 0 16px'}}>
        <div className="grow"></div>
        <select onChange={onSelectCategory} value={cat}>
          <option value="all">All categories</option>
          {categories.map(c=>(<option key={c} value={c}>{c}</option>))}
        </select>
      </div>

      <div className="grid grid-4">
        {filtered.map(p=>(
          <Link to={`/product/${p.id}`} key={p.id} className="card" aria-label={p.title}>
            <img className="thumb" src={p.image} alt={p.title} loading="lazy" />
            <div style={{marginTop:8, minHeight:56}}>{p.title}</div>
            <div className="row" style={{justifyContent:'space-between', marginTop:8}}>
              <div className="price">${p.price.toFixed(2)}</div>
              <div className="muted">★ {p.rating?.rate ?? 0}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
