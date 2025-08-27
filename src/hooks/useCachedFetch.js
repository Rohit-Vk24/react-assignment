
import { useEffect, useState } from 'react'

/**
 * Simple cache with localStorage (no TTL by default).
 * key: unique key for request
 * fetcher: () => Promise<any>
 */
export default function useCachedFetch(key, fetcher){
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    let cancelled = false
    async function run(){
      setLoading(true); setError(null)
      try{
        const cached = localStorage.getItem(key)
        if(cached){
          const parsed = JSON.parse(cached)
          setData(parsed)
          setLoading(false)
        }
        const fresh = await fetcher()
        if(!cancelled){
          setData(fresh)
          localStorage.setItem(key, JSON.stringify(fresh))
          setLoading(false)
        }
      }catch(err){
        if(!cancelled){
          setError(err)
          setLoading(false)
        }
      }
    }
    run()
    return ()=>{ cancelled = true }
  }, [key])

  return { data, error, loading }
}
