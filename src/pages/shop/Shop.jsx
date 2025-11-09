import React from 'react'
import { FaICursor, FaShopify } from "react-icons/fa";
import './shop.css'
import { category } from '../../Category';
import { dummydata } from '../../dummydata';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { AddItem } from '../../redux/cartslice';

function Shop() {
    const [cate, setcate] = useState(dummydata)
  let dispatch=  useDispatch()
   function filterProduct(category){
    

        if (category=='All') {
            setcate(dummydata)
        }
        else{
            const finalitem= dummydata.filter((items)=>(items.category==category))
       
            setcate(finalitem)
        }
    
   }
    return (
        <>
            <div className="shop">
                <p>
                    Shop
                </p>
                <h1>
                    <FaShopify />
                </h1>

            </div>

            <div className="allpoducts">

                {
                    category.map((item) => (
                        <div className="product-listing " id={item.id} onClick={()=>{
                            filterProduct(item.name)

                           
                        }}>
                            <img src={item.image} alt="" />
                            <p>{item.name}</p>
                        </div>
                    ))
                }


            </div>


            <div className="filterProducts">
                {
                   cate.map((items)=>{
                  return  <div className="finalFilteredProducts">
                            <img src={items.image} alt="" />
                            <h3>{items.name}</h3>
                            <p>Rs {items.price} /-</p>

                            <button onClick={()=>{
                                dispatch(AddItem({name:items.name,id:items.id,img:items.image}))
                            }}>
                                Add+
                            </button>

                    </div>
                   })
                }
            </div>
        </>
    )
}

export default Shop