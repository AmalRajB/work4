
import React from 'react'
import { NavLink } from 'react-router-dom'

export const nav = () => {
  return (
    <div>
        
        <nav class="navbar navbar-expand-lg bg-body-tertiary">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">react</a>

    <div class="collapse navbar-collapse" id="navbarNav">
      <ul class="navbar-nav ms-auto"> 
        <li class="nav-item">
          <NavLink to='/' className="nav-link">HOME</NavLink>
        </li>
        <li class="nav-item">
          <NavLink to='/about' className="nav-link">ABOUT</NavLink>
        </li>
        <li class="nav-item">
          <NavLink to='/contact' className="nav-link">CONTACT</NavLink>
        </li>
      </ul>
    </div>
  </div>
</nav>


    </div>
  )
}
export default nav
