import './App.css';
import Home from './Home/Home';
import About from './About/About';
import Products from './Products/Products';
import Contact from './Contact/Contact';
import Login from './Login/Login';
import Checkout from './Checkout/Checkout';
import TopHeader from './Home/TopHeader/TopHeader';
import Nav from './Nav';
import { BrowserRouter as Router , Route , Routes } from 'react-router-dom';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

import { useState } from "react";

function App() {

  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(prev => !prev);
  const hideMenu = () => setMenuOpen(false);

  return (
    <div className="App">
      <Router>
        <TopHeader onToggleMenu={toggleMenu} />
        <Nav isVisible={menuOpen} onHide={hideMenu} />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/login" element={<Login />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
