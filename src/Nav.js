import React from 'react';
import { Link } from 'react-router-dom';

function Nav({ isVisible, onHide }) {
  return (
    <nav className={`nav-menu ${isVisible ? 'active' : ''}`}>
      <ul>
        <li><Link to="/" onClick={onHide}>Home</Link></li>
        <li><Link to="/About" onClick={onHide}>About</Link></li>
        <li><Link to="/Checkout" onClick={onHide}>Checkout</Link></li>
        <li><Link to="/Login" onClick={onHide}>Login</Link></li>
        <li><Link to="/Products" onClick={onHide}>Products</Link></li>
        <li><Link to="/Contact" onClick={onHide}>Contact</Link></li>
      </ul>
    </nav>
  );
}

export default Nav;
