import React, { useState } from 'react';
import Footer from '../Home/Footer/Footer';
import ProductList from '../Home/ProductList/ProductList';
import chair from '../Image/chair.jpeg';

function Products() {
  const [qty, setQty] = useState(1);

  const handleDecrease = () => {
    setQty(prev => Math.max(1, prev - 1));
  };

  const handleIncrease = () => {
    setQty(prev => prev + 1);
  };

  const handleInputChange = (e) => {
    const value = parseInt(e.target.value, 10);
    if (isNaN(value) || value < 1) {
      setQty(1);
    } else {
      setQty(value);
    }
  };

  return (
    <div>

      <div className="product-page justify-content-center">
        <div className="product-layout justify-content-center">
          <div className="product-image">
            <img src={chair} alt=" sofa" />
          </div>

          <div className="product-info">
            <h1 className="product-heading">Nordic Lounge Chair</h1>

            <div className="product-price-block">
              <span className="new-price">$55</span>
              <span className="old-price">$158</span>
            </div>

            <p className="product-desc">
             Nordic Lounge Chair, space-saving, and comfortable seating solution
              that works well in both small and large homes.
            </p>

            <button className="wishlist-btn">
              <span className="wishlist-icon">❤</span> Add to Wishlist
            </button>
            <br></br><br></br>

            <div className="product-qty" style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <button type="button" onClick={handleDecrease}>-</button>
              <input
                type="number"
                min="1"
                value={qty}
                onChange={handleInputChange}
              />
              <button type="button" onClick={handleIncrease}>+</button>
            </div>

            <div className="product-actions">
              <button className="btn btn-main">Add to cart</button>
              <button className="btn btn-outline">Buy it now</button>
            </div>

          </div>
        </div>
      </div>

      <ProductList />
      <Footer />
    </div>
  );
}

export default Products;
