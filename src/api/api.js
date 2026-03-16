const API = "https://your-worker-url/api"

export async function getProducts(){
  const res = await fetch(API + "/products")
  return res.json()
}

export async function placeOrder(data){
  const res = await fetch(API + "/order",{
    method:"POST",
    headers:{ "Content-Type":"application/json" },
    body:JSON.stringify(data)
  })
  return res.json()
}

export async function trackOrder(id){
  const res = await fetch(API + "/track/" + id)
  return res.json()
}