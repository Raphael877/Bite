import React from 'react'
import './Shop.css'

const Shop = () => {
  return (
    <div className='shop'>
      <p>Shop By Categories</p>
      <div className='category-list'>
        <div className='category-item1'>
            <p>TOOTHPASTE BITS</p>
            <div>SHOP NOW</div>
        </div>
        <div className='category-item2'>
            <p>ORAL CARE</p>
            <div>SHOP NOW</div>
        </div>
        <div className='category-item3'>
            <p>SETS</p>
            <div>SHOP NOW</div>
        </div>
        <div className='category-item4'>
            <p>BODY CARE</p>
            <div>SHOP NOW</div>
        </div>
      </div>
    </div>
  )
}

export default Shop
