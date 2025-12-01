import React from "react";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

       
        <div className="footer-box">
          <h3>ABOUT US</h3>
          <p>
            Lorem ipsum dolor sit amet cons adipisicing elit sed do eiusm tempor
            incididunt ut labor et dolore magna aliqua. Ut enim ad minim veniam,
            quis nostrud.
          </p>
        </div>

        
        <div className="footer-box">
          <h3>INFORMATION</h3>
          <ul>
            <li><a href="/">About us</a></li>
            <li><a href="/">Delivery Information</a></li>
            <li><a href="/">Privacy & Policy</a></li>
            <li><a href="/">Terms & Condition</a></li>
            <li><a href="/">Manufactures</a></li>
          </ul>
        </div>

        <div className="footer-box">
          <h3>MY ACCOUNT</h3>
          <ul>
            <li><a href="/">My Account</a></li>
            <li><a href="/">My Cart</a></li>
            <li><a href="/">Login</a></li>
            <li><a href="/">Wishlist</a></li>
            <li><a href="/">Checkout</a></li>
          </ul>
        </div>

        
        <div className="footer-box">
          <h3>NEWSLETTER</h3>
          <p>Enter your email address here:</p>
          <div className="newsletter">
            <input type="email" placeholder="Email Address" /> <br></br> <br></br>
            <button>Subscribe</button>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2025 YourWebsite. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
