import React from 'react'
import { FaShopify } from "react-icons/fa";
import { IoSearch } from "react-icons/io5";
import { IoMdCart } from "react-icons/io";
import './nav.css'
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

function Nav() {
    let totalitems = useSelector((state) => state.xyz)
    return (

        <div className="nav">
            <div className="top-nav">
                <div className="logo">
                    <span>
                        Harsh-shop
                    </span>

                    <span>
                        <FaShopify />
                    </span>
                </div>


                <div className="search-box">
                    <form action="">
                        <input type="text" placeholder='search' />

                        <button>
                            <IoSearch />
                        </button>

                    </form>

                </div>


                <div className="cart-box">
                    <h3>
                        <IoMdCart />
                    </h3>

                    <span>
                        {
                            totalitems.length
                        }
                    </span>
                </div>
            </div>
            <div className="bottom-nav">

                <Link to='/'>Home</Link>
                <Link to='/shop'>Shop</Link>
                <Link to='/cart'>cart</Link>
                <Link to='/contact'>contact</Link>

            </div>


        </div>


        // he

    )
}

export default Nav