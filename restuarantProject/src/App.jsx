import React from 'react'
import burger from './assets/burger.jpg'
import Logo from './assets/foodLogo.png'
import nav from './assets/nav.jpg'

let App=()=>{
    return(
        <>
        <div className="outer">
            <div className="navbar">
            <nav>
                <h3 id='logo'><img src={Logo} alt="" />Restfood</h3>
                <ol>
                    <li>Menu</li>
                    <li>Contact</li>
                    <li>Order now</li>
                </ol>
            </nav>
            </div>

            
            <div className="menu">
                <img src={burger} alt=""/>
                <div className="content">
                    <h3>SPECIAL OFFER </h3>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias excepturi, quam beatae magni dolorem perspiciatis doloribus, exercitationem sint totam, dolor error porro sunt? Voluptates necessitatibus expedita, vitae saepe accusamus nulla!'</p>

                </div>
            </div>
        </div>
        
        </>
    )
}
export default App