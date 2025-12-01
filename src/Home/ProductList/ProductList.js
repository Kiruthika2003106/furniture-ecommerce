import React, { Component } from "react";
import Card from "react-bootstrap/Card";
import img1 from '../../Image/box1.jpeg';
import img2 from '../../Image/box2.jpeg';
import img3 from '../../Image/box3.jpeg';
import Badge from 'react-bootstrap/Badge';
import offer1 from '../../Image/offer1.jpeg';
import offer2 from '../../Image/offer2.jpeg';

class ProductList extends Component {
  constructor(props) {
    super(props);

    this.products = [
      { id: 1, title: "Wooden Chair",badge:"-20%", price: "$.20", img: img1 },
      { id: 2, title: "Modern Sofa", badge:"-30%",price: "$.40", img: img2 },
      { id: 3, title: "Study Table", badge:"-20%",price: "$.30", img: img3 },
      { id: 4, title: "Wooden Chair",badge:"-10%", price: "$.25", img: img1 },
      { id: 5, title: "Modern Sofa", badge:"-20%",price: "$.29", img: img2 },
      { id: 6, title: "Study Table", badge:"-40%",price: "$.19", img: img3 },
      { id: 7, title: "Wooden Chair", badge:"-20%",price: "$.34", img: img1 },
      { id: 8, title: "Modern Sofa", badge:"-10%",price: "$.41", img: img2 },
      { id: 9, title: "Study Table",badge:"-25%", price: "$.15", img: img3 },
      { id: 10, title: "Wooden Chair",badge:"-20%", price: "$.54", img: img1 },
      { id:11, title: "Modern Sofa", badge:"-30%",price: "$.42", img: img2 },
      { id: 12, title: "Study Table",badge:"-10%", price: "$.23", img: img3 },
    ];
  }


  render() {
    return (
        <div className="productlist mt-5" >
            <h2>our products</h2>
            <p>Torem ipsum dolor sit amet, consectetur adipisicing elitsed do <br></br>eiusmo tempor incididunt ut labore</p>
      <div className="d-flex row justify-content-center flex-wrap  ">
        
        {this.products.map((product) => (
          <Card key={product.id} className="card   col-xs-2 col-sm-2 col-md-3">
            <Badge bg="none"  className="badge-pos"> {product.badge} </Badge>
            <Card.Img
              src={product.img}
            />
          
            <div id={`icons-${product.id}`} className="icon-box">
              <i className='fa fa-heart'></i> <br></br>
              <i className='fa fa-shopping-cart'></i> <br></br>
              <i className='fa fa-search'></i> <br></br>
                  
            </div>

            <Card.Body>
              <Card.Title>{product.title}</Card.Title>
              <Card.Text>{product.price}</Card.Text>
            </Card.Body>
          </Card>
        ))}

      </div>
      <div className="offer row d-flex justify-content-center my-5">
      <img src={offer1} className="px-3 col-lg-5 col-sm-3" alt="img"/>
      <img src={offer2} className="px-3 col-lg-5  col-sm-3" alt="img" />
      </div>
      </div>
    );
  }
}


export default ProductList;
