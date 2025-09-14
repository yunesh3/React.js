import React from 'react'
import './Hero.css'
import profile_img from '../../assets/profile_img.svg'
import AnchorLink from 'react-anchor-link-smooth-scroll'

const Hero = () => {
  return (
    <div className='hero' id='home'>
        <img src={profile_img} alt="" />
        <h1><span>I'm yunesh,</span> frontend developer based in chennai</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Cum excepturi maxime vel, repellendus aliquid illum expedita neque natus dicta voluptatibus.</p>
        <div className="hero-action">
            <div className="hero-connect"><AnchorLink className='anchor-link' offset={50} href='#contact'>Connect With Me</AnchorLink></div>
            <div className="hero-resume">My resume</div>
        </div>

    </div>
  )
}

export default Hero