import React from 'react'
import './Use.css'
import img9 from '../assets/step1.webp'
import img10 from '../assets/step2.webp'
import img11 from '../assets/step3.webp'

const Use = () => {
  return (
    <div className='use'>
        <div className='use-wrapper'>
      <h1>How to use</h1>
      <div className='card-div'>
        <div className='card'>
            <img src={img9} />
            <div className='numcontent'>
            <div className='num'>1</div>
            <div className='content'>
                    <p className='up'>Grab a toothpaste bit</p>
                    <p className='below'>A single Bit is all you need each time</p>
                </div>
                </div>
        </div>
        <div className='card'>
            <img src={img10} />
            <div className='numcontent'>
            <div className='num'>2</div>
            <div className='content'>
                    <p className='up'>Chew your bit</p>
                    <p className='below'>A soft paste will form in your mouth</p>
                </div>
                </div>
        </div>
        <div className='card'>
            <img src={img11} />
            <div className='numcontent'>
                <div className='num'>3</div>
                <div className='content'>
                    <p className='up'>Brush with a wet toothbrush</p>
                    <p className='below'>It'll foam up just like a regular Toothpaste</p>
                </div>
            </div>
        </div>
      </div>
      <button>SHOP NOW</button>
      </div>
    </div>
  )
}

export default Use
