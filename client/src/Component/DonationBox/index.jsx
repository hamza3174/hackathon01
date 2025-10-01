import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/pagination';

// import required modules
import { FreeMode, Pagination, Autoplay } from "swiper/modules";

export default function DonationBox() {
  return (
    <div className='section-padding'>
 <Swiper
  slidesPerView={3}
  spaceBetween={30}
  freeMode={true}
  pagination={{ clickable: true }}
  autoplay={{
    delay: 2500, // 2.5s between slides
    disableOnInteraction: false, // keep autoplay after user swipes
  }}
  loop={true}
  modules={[FreeMode, Pagination, Autoplay]}
  className="mySwiper"
>


<div className=''>

           {/* Slider 1 */}
        <SwiperSlide className=' shadow px-2 py-3 mb-5 bg-white rounded d-flex justify-content-center align-items-center'>
         <div className="card shadow-sm border-0" style={{ width: "22rem" }}>
  <img
    src="https://preview.colorlib.com/theme/chariter/assets/img/gallery/services-img2.jpg.webp"
    className="card-img-top"
    alt="campaign"
  />

  <div className="card-body">
    <h4 className="card-title">Help the ecosystem</h4>
    <p className="card-text small text-muted">
      Lorem ipsum dolor, sit amet consectetur adipisicing elit. 
      Molestiae dolorum nesciunt architecto cumque
    </p>

    <div className="d-flex align-items-center gap-4">
      {/* Donate Button */}
      <button className="donate-btn btn btn-sm px-4 py-3 text-white">
        Donate
      </button>

      {/* Goal */}
      <div>
        <span className="fw-bold text-danger">$67845</span>
        <p className="mb-0 small">Goal</p>
      </div>

      {/* Raised */}
      <div>
        <span className="fw-bold text-danger">$67845</span>
        <p className="mb-0 small">Raised</p>
      </div>
    </div>
  </div>
</div>

            </SwiperSlide>


               {/* Slider 2 */}
              <SwiperSlide className=' shadow px-2 py-3 mb-5 bg-white rounded d-flex justify-content-center align-items-center'>
         <div className="card shadow-sm border-0" style={{ width: "22rem" }}>
  <img
    src="https://preview.colorlib.com/theme/chariter/assets/img/gallery/services-img1.jpg.webp"
    className="card-img-top"
    alt="campaign"
  />

  <div className="card-body">
    <h4 className="card-title"> Feed the Hungry</h4>
    <p className="card-text small text-muted">
      Lorem ipsum dolor, sit amet consectetur adipisicing elit. 
      Molestiae dolorum nesciunt architecto cumque
    </p>

    <div className="d-flex align-items-center gap-4">
      {/* Donate Button */}
      <button className="donate-btn btn btn-sm px-4 py-3 text-white">
        Donate
      </button>

      {/* Goal */}
      <div>
        <span className="fw-bold text-danger">$67845</span>
        <p className="mb-0 small">Goal</p>
      </div>

      {/* Raised */}
      <div>
        <span className="fw-bold text-danger">$67845</span>
        <p className="mb-0 small">Raised</p>
      </div>
    </div>
  </div>
</div>

            </SwiperSlide>

             <SwiperSlide className=' shadow px-2 py-3 mb-5 bg-white rounded d-flex justify-content-center align-items-center'>
         <div className="card shadow-sm border-0" style={{ width: "22rem" }}>
  <img
    src="https://preview.colorlib.com/theme/chariter/assets/img/gallery/services-img3.jpg.webp"
    className="card-img-top"
    alt="campaign"
  />

  <div className="card-body">
    <h4 className="card-title">Help Senior Citizen</h4>
    <p className="card-text small text-muted">
      Lorem ipsum dolor, sit amet consectetur adipisicing elit. 
      Molestiae dolorum nesciunt architecto cumque
    </p>

    <div className="d-flex align-items-center gap-4">
      {/* Donate Button */}
      <button className="donate-btn btn btn-sm px-4 py-3 text-white">
        Donate
      </button>

      {/* Goal */}
      <div>
        <span className="fw-bold text-danger">$67845</span>
        <p className="mb-0 small">Goal</p>
      </div>

      {/* Raised */}
      <div>
        <span className="fw-bold text-danger">$67845</span>
        <p className="mb-0 small">Raised</p>
      </div>
    </div>
  </div>
</div>

            </SwiperSlide>
  

                     {/* Slider 3 */}
             <SwiperSlide className=' shadow px-2 py-3 mb-5 bg-white rounded d-flex justify-content-center align-items-center'>
         <div className="card shadow-sm border-0" style={{ width: "22rem" }}>
  <img
    src="https://plus.unsplash.com/premium_photo-1682092585257-58d1c813d9b4?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    className="card-img-top"
    alt="campaign"
  />

  <div className="card-body">
    <h4 className="card-title">Sponsor the Child</h4>
    <p className="card-text small text-muted">
      Lorem ipsum dolor, sit amet consectetur adipisicing elit. 
      Molestiae dolorum nesciunt architecto cumque
    </p>

    <div className="d-flex align-items-center gap-4">
      {/* Donate Button */}
      <button className="donate-btn btn btn-sm px-4 py-3 text-white">
        Donate
      </button>

      {/* Goal */}
      <div>
        <span className="fw-bold text-danger">$67845</span>
        <p className="mb-0 small">Goal</p>
      </div>

      {/* Raised */}
      <div>
        <span className="fw-bold text-danger">$67845</span>
        <p className="mb-0 small">Raised</p>
      </div>
    </div>
  </div>
</div>

            </SwiperSlide>
                         

                         {/* Slider 4 */}
             <SwiperSlide className=' shadow px-2 py-3 mb-5 bg-white rounded d-flex justify-content-center align-items-center'>
         <div className="card shadow-sm border-0" style={{ width: "22rem" }}>
  <img
    src="https://plus.unsplash.com/premium_photo-1721861984017-ef46d9c25ed1?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    className="card-img-top"
    alt="campaign"
  />

  <div className="card-body">
    <h4 className="card-title">Save the Children</h4>
    <p className="card-text small text-muted">
      Lorem ipsum dolor, sit amet consectetur adipisicing elit. 
      Molestiae dolorum nesciunt architecto cumque
    </p>

    <div className="d-flex align-items-center gap-4">
      {/* Donate Button */}
      <button className="donate-btn btn btn-sm px-4 py-3 text-white">
        Donate
      </button>

      {/* Goal */}
      <div>
        <span className="fw-bold text-danger">$67845</span>
        <p className="mb-0 small">Goal</p>
      </div>

      {/* Raised */}
      <div>
        <span className="fw-bold text-danger">$67845</span>
        <p className="mb-0 small">Raised</p>
      </div>
    </div>
  </div>
</div>

            </SwiperSlide>


                      {/* Slider 6 */}
             <SwiperSlide className=' shadow px-2 py-3 mb-5 bg-white rounded d-flex justify-content-center align-items-center'>
         <div className="card shadow-sm border-0" style={{ width: "22rem" }}>
  <img
    src="https://plus.unsplash.com/premium_photo-1723478421002-16ca4d280ffd?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    className="card-img-top"
    alt="campaign"
  />

  <div className="card-body">
    <h4 className="card-title">Help the ecosystem</h4>
    <p className="card-text small text-muted">
      Lorem ipsum dolor, sit amet consectetur adipisicing elit. 
      Molestiae dolorum nesciunt architecto cumque
    </p>

    <div className="d-flex align-items-center gap-4">
      {/* Donate Button */}
      <button className="donate-btn btn btn-sm px-4 py-3 text-white">
        Donate
      </button>

      {/* Goal */}
      <div>
        <span className="fw-bold text-danger">$67845</span>
        <p className="mb-0 small">Goal</p>
      </div>

      {/* Raised */}
      <div>
        <span className="fw-bold text-danger">$67845</span>
        <p className="mb-0 small">Raised</p>
      </div>
    </div>
  </div>
</div>

            </SwiperSlide>



                               {/* Slider 7 */}
              <SwiperSlide className=' shadow px-2 py-3 mb-5 bg-white rounded d-flex justify-content-center align-items-center'>
         <div className="card shadow-sm border-0" style={{ width: "22rem" }}>
  <img
    src="https://plus.unsplash.com/premium_photo-1682092116121-caa7899b0180?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    className="card-img-top"
    alt="campaign"
  />

  <div className="card-body">
    <h4 className="card-title">Protect the Planet</h4>
    <p className="card-text small text-muted">
      Lorem ipsum dolor, sit amet consectetur adipisicing elit. 
      Molestiae dolorum nesciunt architecto cumque
    </p>

    <div className="d-flex align-items-center gap-4">
      {/* Donate Button */}
      <button className="donate-btn btn btn-sm px-4 py-3 text-white">
        Donate
      </button>

      {/* Goal */}
      <div>
        <span className="fw-bold text-danger">$67845</span>
        <p className="mb-0 small">Goal</p>
      </div>

      {/* Raised */}
      <div>
        <span className="fw-bold text-danger">$67845</span>
        <p className="mb-0 small">Raised</p>
      </div>
    </div>
  </div>
</div>

            </SwiperSlide>

    </div>
      </Swiper>
    </div>
  );
}
