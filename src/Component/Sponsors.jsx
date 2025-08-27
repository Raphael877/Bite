import React from 'react'
import './Sponsors.css'
import img1 from '../assets/forbes.png'
import img2 from '../assets/cos.png'
import img3 from '../assets/oprah.png'
import img4 from '../assets/goop.png'
import img5 from '../assets/vogue.png'
import img6 from '../assets/ele.png'
import img7 from '../assets/women.png'
import img8 from '../assets/ele.png'

const Sponsors = () => {
  return (
    <div className='sponsors'>
      <h3>AS SEEN IN</h3>
      <div className='sponsors-images'>
        <img src={ img1 }/>
        <img src={ img2 }/>
        <img src={ img3 }/>
        <img src={ img4 }/>
        <img src={ img5 }/>
        <img src={ img6 }/>
        <img src={ img7 }/>
        <img src={ img8 }/>
      </div>
    </div>
  )
}

export default Sponsors
