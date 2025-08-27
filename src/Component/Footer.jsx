import React from 'react'
import'./Footer.css'
import { CiBitcoin } from "react-icons/ci";
import { TbMedicalCrossCircle } from "react-icons/tb";
import { GiButterflyWarning } from "react-icons/gi";
import { FaStamp } from "react-icons/fa6";

const Footer = () => {
  return (
    <div className='footer'>
        <div className='footer-left'>
            <div className='footer-left-content'>
                <h3>STAY IN THE KNOW</h3>
                <p>Sign up for 10% off your first order</p>
                <input type='text' placeholder='Enter email address' />
                <p>subscribe</p>
                <div className='footer-icons'>
                    <CiBitcoin />
                    <TbMedicalCrossCircle />
                    <GiButterflyWarning />
                    <FaStamp />
                </div>
            </div>
        </div>
        <div className='footer-right'>
            <div className='footer-right-top'>
                <div>SHOP
                    <ul>
                        <li>All product</li>
                        <li>Body</li>
                        <li>Oral care</li>
                        <li>Set</li>
                    </ul>
                </div>
                <div>LEARN
                    <ul>
                        <li>Ingredient</li>
                        <li>Sustainability</li>
                        <li>About Us</li>
                        <li>Store Location</li>
                    </ul>
                </div>
                <div>HELP
                    <ul>
                        <li>Customer Service</li>
                        <li>Returns</li>
                        <li>Shipping</li>
                        <li>FAQ</li>
                    </ul>
                </div>
                <div>FOLLOW
                    <ul>
                        <li>Instagram</li>
                        <li>Facebook</li>
                        <li>Twitter</li>
                        <li>Pinterest</li>
                    </ul>
                </div>
                <div className='arrow'>↑</div>
            </div>
            <div className='footer-right-bottom'>
                &copy; 2025 Bite. All Rights Reserved.
                <div className='links'>
                    <span>Privacy Policy</span>
                    <span>Terms of Service</span>
                    <span>Accessibility</span>
                    <span>hello@bite.com</span>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Footer
