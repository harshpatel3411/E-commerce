import React from 'react'
import './product.css'
import { useDispatch } from 'react-redux'
import { AddItem } from '../../redux/cartslice.js'; // ✅ Correct (matches export)

function Product({ id, name, price, img }) {

  let dispatch = useDispatch()

  return (
    <div className='product-list'>
      <div className='product-list-img'>
        <img src={img} alt="" />
      </div>

      <span>

        <h3>{name}</h3>
        <h2>Rs {price}/-</h2>
      </span>

      <button
        onClick={() => {
          dispatch(AddItem({name: name, id:id, price:price, img:img })); // ✅ Correct way to dispatch
          alert("Item added");
        }}
      >
        Add+
      </button>



    </div>
  )
}

export default Product