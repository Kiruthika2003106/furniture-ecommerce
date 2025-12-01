import React, { useState } from 'react';
import Footer from '../Home/Footer/Footer';

function Checkout() {
  const [paymentMethod, setPaymentMethod] = useState('card');

  return (
    <div>
      <div className='out'>
      <div className="checkout-page">
        <h2>Checkout</h2>
        <form className="checkout-form">
        
          <section>
            <h4>Contact Information</h4>
            <input type="email" placeholder="Email" required />
            <input type="text" placeholder="Phone" required />
          </section>

          {/* Shipping Address */}
          <section>
            <h4>Shipping Address</h4>
            <input type="text" placeholder="Full Name" required />
            <input type="text" placeholder="Address" required />
            <input type="text" placeholder="City" required />
            <input type="text" placeholder="Zip code" required />
          </section>

          {/* Payment Methods */}
          <section className="payment-methods">
            <h4>Payment Method</h4>

            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                value="card"
                checked={paymentMethod === 'card'}
                onChange={() => setPaymentMethod('card')}
              />
              
            </label><span>Credit / Debit Card</span> <br></br>

            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                value="upi"
                checked={paymentMethod === 'upi'}
                onChange={() => setPaymentMethod('upi')}
              />
              
            </label><span>UPI</span><br></br>

            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                value="cod"
                checked={paymentMethod === 'cod'}
                onChange={() => setPaymentMethod('cod')}
              />
            </label><span>Cash on Delivery</span><br></br>

          
            {paymentMethod === 'card' && (
              <div className="payment-extra">
                <input type="text" placeholder="Card Number" required />
                <div className="inline-inputs">
                  <input type="text" placeholder="MM/YY" required />
                  <input type="text" placeholder="CVC" required />
                </div>
              </div>
            )}

            {paymentMethod === 'upi' && (
              <div className="payment-extra">
                <input type="text" placeholder="UPI ID (e.g. name@bank)" required />
              </div>
            )}

            {paymentMethod === 'cod' && (
              <p className="payment-note">
                Pay in cash when your order is delivered.
              </p>
            )}
          </section>

          <section>
            <h4>Your Order</h4>
            <div className="order-summary">
              <div className="row-line">
                <span> Sofa</span>
                <span>$100</span>
              </div>
              <div className="row-line">
                <span>Shipping</span>
                <span>$10</span>
              </div>
              <div className="row-line total">
                <span>Total</span>
                <span>$110</span>
              </div>
            </div>
            <button type="submit" className="place-order-btn">
              Place Order
            </button>
          </section>
        </form>
      </div>
      </div>
      <Footer />
    </div>
  );
}

export default Checkout;
