import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import './cart.css'
import ec from '../../assets/emptycart.png';
import { RemoveItem } from '../../redux/cartslice';
function Cart() {
  const values = useSelector((state) => state.xyz);
  console.log(values);
 let dispatch= useDispatch()

  return (
    <div className='container'>
      {
        values.length > 0 ? values.map((product) => (
          <div className="productListing">
            <div className="right-item">
              <div className="left">
                <img src={product.img} alt="" />

              </div>
              <div className="right">
                <h2>{product.name}</h2>
                <h2>Rs {product.price}-/</h2>


              </div>
            </div>
            <div className="left-item">
              <button onClick={()=>{
                dispatch(RemoveItem(product.id))
              }}>
                Remove
              </button>
            </div>
          </div>

        )) : <div className='emptycart'>
          <img src={ec} alt="" />
        <p>Empty Cart Items</p>
        </div>


      }
    </div>
  )
}

export default Cart

