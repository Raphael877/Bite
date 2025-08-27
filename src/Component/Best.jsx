import React from 'react'
import './Best.css'

const Best = () => {
  return (
    <div className='best'>
        <h3>Shop Best Sellers</h3>
        <div className='best-images'>
            <div className='best-image'>
                <div className='best-text'>TOOTHPASTE BITS FLUORIDE-FREE</div>
                <div className='best-button'>ADD TO BAG</div>
            </div>
            <div className='best-image'>
                <div className='best-text'>TOOTHPASTE BITS WITH FLUORIDE</div>
                <div className='best-button'>ADD TO BAG</div>
            </div>
            <div className='best-image'>
                <div className='best-text'>DEODORANT SET</div>
                <div className='best-button'>ADD TO BAG</div>
            </div>
            <div className='best-image'>
                <div className='best-text'>MOUTHWASH BITS</div>
                <div className='best-button'>ADD TO BAG</div>
            </div>
        </div>
    </div>
  )
}

export default Best
