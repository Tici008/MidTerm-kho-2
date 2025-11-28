import React from "react";
import "./Banner.css";
import bannerImg from "../img/a15988d83feb9d7a97a93cac67eb291272ab227e.jpg";
import bannerOverlay from "../img/overlay.png";

function Banner({ description, name }) {
  return (
    <div className="banner-container">
      <div className="banner-text">
        <h1 className="banner-text-title">{name}</h1>
        <p className="banner-text-para">{description}</p>
      </div>

      <div className="banner-overlay">
        <img src={bannerOverlay} alt="" />
      </div>
      <img src={bannerImg} alt="123" />
    </div>
  );
}

export default Banner;
