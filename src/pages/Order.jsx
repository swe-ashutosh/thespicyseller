import { useState } from "react"
import { placeOrder } from "../api/api"

export default function Order(){

  const [form,setForm] = useState({
    name:"",
    phone:"",
    address:""
  })

  async function submit(e){
    e.preventDefault()
    const res = await placeOrder(form)
    alert("Order placed ID: " + res.orderId)
  }

  return(
    <div className="container">
      <h1>Place Order</h1>

      <form onSubmit={submit}>

        <input placeholder="Name"
          onChange={e=>setForm({...form,name:e.target.value})}/>

        <br/><br/>

        <input placeholder="Phone"
          onChange={e=>setForm({...form,phone:e.target.value})}/>

        <br/><br/>

        <textarea placeholder="Address"
          onChange={e=>setForm({...form,address:e.target.value})}/>

        <br/><br/>

        <button>Submit Order</button>

      </form>
    </div>
  )
}