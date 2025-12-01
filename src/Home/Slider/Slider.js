import Carousel from 'react-bootstrap/Carousel';
import slider1 from '../../Image/slider-img1.jpg';
import slider2 from '../../Image/slider-img2.jpg';

function Slider() {
  return (
    <div>
    <div className='slider'>
    <Carousel data-bs-theme="light">
      <Carousel.Item>
        <img
          className="d-block "
          src={slider1}
          alt="First slide"
        />
        <Carousel.Caption>
          <h2>new product</h2>
          <h1>flexible sofa set</h1>      
          <p>Torem ipsum dolor sit amet, consectetur adipisicing elitsed do<br></br> eiusmo tempor incididunt ut labore</p>
          <button>shop now</button>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img
          className="d-block "
          src={slider2}
          alt="Second slide"
        />
        <Carousel.Caption> 
        <h2>new product</h2>
        <h1>flexible sofa set</h1>
        <p>Torem ipsum dolor sit amet, consectetur adipisicing elitsed do <br></br> eiusmo tempor incididunt ut labore</p>
        <button>shop now</button>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
    </div>
    </div>
    
  );
}


export default Slider;