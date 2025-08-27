import React from 'react'
import './Review.css'
import img12 from '../assets/homepage.webp'
import img13 from '../assets/homepage2.webp'
import { FaStar } from "react-icons/fa6";

const Review = () => {
  return (
    <div className='review'>
        <div className='review-wrapper'>
            <h1>21,000+ Reviews For A Reason</h1>
            <div className='image-cont'>
                <div className='first-image'>
                    <img src={img12} />
                </div>
                <div className='mid-div'>
                    <div className='first-mid-div'> 
                        <div className='top-mid-div'>
                            <p>No mess, cleans and whitens beautifully, and no plastic or repeat containers!</p>
                        </div>
                        <div className='bottom-mid-div'>
                            <p className='chris'>CHRISSY B.</p>
                            <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
                        </div>
                    </div>
                    <img src={img13} />
                </div>
                <div className='third-div'>
                    <div className='top-mid-div'>
                        <p>Best toothpaste I’ve ever used!</p>
                    </div>
                    <div className='bottom-mid-div'>
                        <p className='chris'>LUCY R.</p>
                        <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
                    </div>
                </div>
            </div>
            <button>READ ALL REVIEWS</button>
        </div>
      
    </div>
  )
}

export default Review
