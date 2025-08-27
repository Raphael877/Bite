import React from 'react'
import './Hero.css'
import { AiFillMessage } from "react-icons/ai";

const Hero = () => {
  return (
    <div className='hero'>
        <div className='top-hero'>
            <h1>It's time to <br></br>brush better.</h1>
            <p>Clean up your routine with<br></br> Toothpaste Bits. No plastic tubes,<br></br> no harsh chemicals – just a better<br></br> way to brush your teeth.</p>
            <button>SHOP NOW</button>
        </div>
        <div className='bottom-hero'>
            <div className='bottom-hero-items'>
                <div className='bottom-hero-items-left'>
                    <div className='getoff'>Get 10% off</div>
                    <div className='times-div'>x</div>
                </div>
                <div className='message-icon'>
                    <AiFillMessage />
                </div>

            </div>
        </div>
    </div>
  )
}

export default Hero
