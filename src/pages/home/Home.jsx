import React from 'react'
import bg from '../../assets/bg0.gif'
import './home.css'
import { category } from '../../Category'
import { dummydata } from '../../dummydata'
import { useState } from 'react'
import Product from '../../components/Product/Product'
// rfce

function Home() {
  const [cate, setcate] = useState(dummydata)

  function filterProducts(category) {
 const  updatedCategory= dummydata.filter((item)=>(
      item.category==category
   ))

   setcate(updatedCategory)
  }
  return (
    <div className='Home'>

      <div className="hero-bg">
        <img src={bg} alt="" />
      </div>


      <div className='categories'>
        {
          category.slice(0, 5).map((item) => (
            <div className='category ' key={item.id} onClick={
              () => {
                filterProducts(item.name)
              }
            }>
              <div className='category-img'>
                <img src={item.image} alt="" />
              </div>
              <span>
                <h3>{item.name}</h3>
              </span>
            </div>


          ))
        }
      </div>


      <h1>Trending Products</h1>


      <div className='product-section'>

        {
          cate.slice(0, 7).map((product) => (
            <Product key={product.id} img={product.image} price={product.price} id={product.id} name={product.name} />
          ))
        }

      </div>


    </div>
  )
}

export default Home