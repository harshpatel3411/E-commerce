import { useState } from 'react'
import {BrowserRouter, Route,Routes} from 'react-router-dom'
import Nav from './components/nav/Nav.jsx'
import Home from './pages/home/Home.jsx'
import Shop from './pages/shop/Shop.jsx'
import Cart from './pages/cart/Cart.jsx'

function App() {


  return (
    <>
     <BrowserRouter>
      <Nav/>


      <Routes>
      <Route  path='/' element={<Home/>}/>
      <Route  path='/shop' element={<Shop/>}/>
      <Route  path='/cart' element={<Cart/>}/>

      </Routes>

      
        
     </BrowserRouter>
    </>
  )
}

export default App
