import { useState } from "react"
import { trackOrder } from "../api/api"

export default function Track(){

  const [id,setId] = useState("")
  const [status,setStatus] = useState("")

  async function track(){
    const res = await trackOrder(id)
    setStatus(res.status)
  }

  return(
    <div className="container">
      <h1>Track Order</h1>

      <input placeholder="Order ID"
        onChange={e=>setId(e.target.value)}/>

      <button onClick={track}>Track</button>

      <p>Status: {status}</p>
    </div>
  )
}