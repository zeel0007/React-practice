import React from 'react'
import './Navbar.css'

const Navbar = () => {
  return (
    <div className='nav'>
        <div className='logo'>
            <h1>Horizon Courts</h1>
        </div>
        <div className='menu'>
            <p>About Us</p>
            <p>Services</p>
            <p>Coaches</p>
            <p>Events</p>
            <p>Contacts</p>

            
        </div>
        <div className='btn'>
           <button>Book now </button>
        </div>
       

    </div>
  )
}

export default Navbar