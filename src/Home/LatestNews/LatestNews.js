import React from 'react';
import news1 from '../../Image/news1.jpeg';
import news2 from '../../Image/news2..jpeg';
import news3 from '../../Image/news3.jpeg';

function LatestNews() {
  return (
    <div className="latest-news   my-5">
      <h2 className=" mb-4">Latest News</h2>
      <p>Torem ipsum dolor sit amet, consectetur adipisicing elitsed do<br></br> eiusmo tempor incididunt ut labore</p>
      <div className="row d-flex justify-content-center">

        <div className="  col-xs-3 col-sm-9 col-md-4 col-lg-3">
          <div className="news-card">
            <img src={news1} className="img-fluid mb-3" alt="News 1" />
            <h4 className="mt-2">World Economy Update</h4>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quisquam repellat autem doloremque</p>
            <button>read more</button>
          </div>
        </div>

        <div className=" col-xs-3 col-sm-9 col-md-4 col-lg-3">
          <div className="news-card">
            <img src={news2} className="img-fluid mb-3" alt="News 2" />
            <h4 className="mt-2">Technology Advancements</h4>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quisquam repellat autem doloremque.</p>
            <button>read more</button>
          </div>
        </div>

        <div className=" col-xs-3 col-sm-9 col-md-4 col-lg-3">
          <div className="news-card">
            <img src={news3} className="img-fluid mb-3" alt="News 3" />
            <h4 className="mt-2">Environment & Nature</h4>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quisquam repellat autem doloremque.</p>
            <button>read more</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LatestNews;
