import { useEffect, useState } from "react"
import { getProducts } from "../api/api"

export default function Products(){

  const [products,setProducts] = useState([])

  useEffect(()=>{
    getProducts().then(setProducts)
  },[])

  return(
    <div className="container">
      <h1>Products</h1>

      {products.map(p=>(
        <div className="product" key={p.id}>
          <img src={p.image} width="150"/>
          <h3>{p.name}</h3>
          <p>{p.description}</p>
          <strong>₹{p.price}</strong>
        </div>
      ))}

    </div>
  )
}