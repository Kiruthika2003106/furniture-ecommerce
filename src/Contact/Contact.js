import React from 'react';
import Footer from '../Home/Footer/Footer';
import ContactUs from './ContactUs';

function Contact() {
  return (
    <div>
      <iframe
      title="gmap"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.2183697388755!2d80.20384337507842!3d13.08534248724059!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a526421fb57c9a9%3A0xaa10b67c21922a59!2sFITA%20Academy-AWS%20Data%20Science%20Java%20Python%20Digital%20Marketing%20Training%20Chennai!5e0!3m2!1sen!2sin!4v1764096103862!5m2!1sen!2sin"
        width="1100"
        height="550"
        style={{ border: 0 }}   
        className='mt-5'
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"></iframe>

      <div className='onebox row d-flex justify-content-center'>
      <div className=" col col-md-3 contact-box p-4  ">

    <h3 className="mb-4">Contact Info</h3>

    <p><strong>Phone :</strong>+012 345 678 102</p>

    <p><strong>Email :</strong>urname@email.com</p>

    <p><strong>Address :</strong>
      Address goes here,
      street, Crossroad 123.
    </p>

  
    <div className="d-flex gap-3 fs-4">
      <i className="fa fa-facebook"></i>
      <i className="fa fa-twitter"></i>
      <i className="fa fa-instagram"></i>
      <i className="fa fa-youtube"></i>
    </div>
  </div>
      <ContactUs className="col col-md-6"></ContactUs> 
      </div>
      <Footer></Footer>

    </div>
  )
}

export default Contact
