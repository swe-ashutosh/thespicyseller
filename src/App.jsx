import { BrowserRouter, Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"

import Home from "./pages/Home"
import Products from "./pages/Products"
import Order from "./pages/Order"
import Track from "./pages/Track"
import Blog from "./pages/Blog"
import About from "./pages/About"
import Contact from "./pages/Contact"

export default function App(){
  return (
    <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/products" element={<Products/>}/>
        <Route path="/order" element={<Order/>}/>
        <Route path="/track" element={<Track/>}/>
        <Route path="/blog" element={<Blog/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/contact" element={<Contact/>}/>
      </Routes>
    </BrowserRouter>
  )
}