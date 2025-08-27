import React from 'react'
import './Header.css'
import { LiaShoppingBagSolid } from "react-icons/lia";
import { CgProfile } from "react-icons/cg";

const Header = () => {
  return (
    <div className='header'>
        <div className='headerwrapper'>
            <h4>BECAUSE IT'S THE EARTH</h4>
            <div className='navlinks'>
                <div>SHOP </div>
                <div>ABOUT </div>
                <div>OUR IMPACT</div>
            </div>
            <div className='header-icons'>
                <CgProfile />
                <LiaShoppingBagSolid />
            </div>
        </div>
      
    </div>
  )
}

export default Header
