import React from 'react';
import Footer from '../Home/Footer/Footer';
import './about.css';
import about from '../Image/news2..jpeg';
import Slick from './Slick';
function AboutFurniture() {
  return (
    <div>

      {/* Company Story */}
      <section className="about py-5">
        <div className="container">
          <div className="row stry ">
            <div className=" text col-lg-6">
              <h1 className='pb-3'>Welcome to Furns</h1>
              <p>
                Established in 1995, Elegant Furnishings began with a simple vision: to provide handcrafted quality furniture that lasts generations.
                Each piece reflects careful attention to detail, sustainable sourcing, and a dedication to excellence.
              </p>
              <p>
                We proudly serve homeowners, architects, and designers worldwide, bringing elegance and comfort to every space.
              </p>
              <p>
                Established in 1995, Elegant Furnishings began with a simple vision: to provide handcrafted quality furniture that lasts generations.
                Each piece reflects careful attention to detail, sustainable sourcing, and a dedication to excellence.
              </p> 
            </div>
            <div className=" image col-lg-6">
              <img 
                src={about} 
                alt="Craftsmanship in Furniture" 
                className="img-fluid rounded shadow" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="py-5 bg-light">
        <div className="container">
          <h2 className="text-center mb-4">Our Mission & Vision</h2>
          <div className="row gy-4 text-center">
            <div className="col-md-6">
              <h4>Mission</h4>
              <p>
                To craft high-quality, timeless furniture that transforms interiors and enriches lifestyles, all through sustainable and ethical practices.
              </p>
            </div>
            <div className="col-md-6">
              <h4>Vision</h4>
              <p>
                To become a global leader in premium furniture by combining innovation, craftsmanship, and customer satisfaction in every creation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values with Icons */}
      <section className="py-5">
        <div className="container">
          <h2 className="text-center mb-4">Why Choose Us</h2>
          <div className="row gy-4 text-center">
            <div className="col-md-4">
              <i className="fa fa-leaf fa-3x mb-3" style={{ color: '#228B22' }}></i>
              <h5>Sustainable Materials</h5>
              <p>We prioritize eco-friendly woods and fabrics to minimize environmental impact.</p>
            </div>
            <div className="col-md-4">
              <i className="fa fa-cogs fa-3x mb-3" style={{ color: '#DAA520' }}></i>
              <h5>Expert Craftsmanship</h5>
              <p>Our furniture is skillfully handcrafted by experienced artisans for quality and durability.</p>
            </div>
            <div className="col-md-4">
              <i className="fa fa-truck fa-3x mb-3" style={{ color: '#4682B4' }}></i>
              <h5>Reliable Delivery</h5>
              <p>Fast and safe shipping ensures your furniture arrives perfectly and on time.</p>
            </div>
          </div>
        </div>
      </section>

      <Slick/>

      <section className="py-5 bg-secondary text-white text-center">
        <div className="container">
          <h2>Ready to Furnish Your Home Beautifully?</h2>
          <p className="mb-4">Explore our collection and experience the perfect blend of style and comfort.</p>
          <a href="/shop" className="btn btn-light btn-lg rounded-pill">Shop Now</a>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default AboutFurniture;
