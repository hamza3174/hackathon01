import { Button } from "antd";
import React from "react";
import { Link } from "react-router-dom";

const ImageSlider = () => {
  return (
    <div>
      <div
        id="carouselExampleInterval"
        className="carousel slide"
        data-bs-ride="carousel"
      >
        <div className="carousel-inner">
          {/* Slide 1 */}
          <div className="carousel-item active" data-bs-interval="10000">
            <img
              src="https://images.unsplash.com/photo-1490424660416-359912d314b3?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0"
              className="d-block w-100 hero-img"
              alt="First Slide"
            />
            <div className="carousel-caption d-flex flex-column justify-content-center h-100">
              <h1 className="fw-bold text-uppercase">Support a Cause</h1>
              <p className="lead">Join hands to bring change in someone's life</p>
          <div className="d-inline-block">
 
<Link to="/auth/login">
  <Button type="primary" size="large">
    Donate Now
  </Button>
</Link>
</div>

            </div>
          </div>

          {/* Slide 2 */}
          <div className="carousel-item" data-bs-interval="2000">
            <img
              src="https://images.unsplash.com/photo-1631506317240-eac1596c87a6?q=80&w=1031&auto=format&fit=crop&ixlib=rb-4.1.0"
              className="d-block w-100 hero-img"
              alt="Second Slide"
            />
            <div className="carousel-caption d-flex flex-column justify-content-center h-100">
              <h1 className="fw-bold text-uppercase">Every Penny Counts</h1>
              <p className="lead">Your small help can create a big impact</p>
                      <div className="d-inline-block">

<Link to="/auth/login">
  <Button type="primary" size="large">
    Donate Now
  </Button>
</Link>
</div>
            </div>
          </div>

          {/* Slide 3 */}
          <div className="carousel-item">
            <img
              src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?fm=jpg&q=60&w=2000"
              className="d-block w-100 hero-img"
              alt="Third Slide"
            />
            <div className="carousel-caption d-flex flex-column justify-content-center h-100">
              <h1 className="fw-bold text-uppercase">Be the Change</h1>
              <p className="lead">Together we can create a better tomorrow</p>
                        <div className="d-inline-block">

<Link to="/auth/login">
  <Button type="primary" size="large">
    Donate Now
  </Button>
</Link>

</div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExampleInterval"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExampleInterval"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    </div>
  );
};

export default ImageSlider;
