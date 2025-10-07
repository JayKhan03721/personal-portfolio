import React from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import colorSharp from "../assets/img/color-sharp.png";

// ✅ Import the CircularProgress component
import { CircularProgress } from "./CircularProgress";

export const Skills = () => {
  const responsive = {
    superLargeDesktop: {
      breakpoint: { max: 4000, min: 3000 },
      items: 5,
    },
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 3,
    },
    tablet: {
      breakpoint: { max: 1024, min: 464 },
      items: 2,
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1,
    },
  };

  return (
    <section className="skill" id="skills">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="skill-bx wow zoomIn">
              <h2>Skills</h2>
              <p>
                I specialize in creating responsive, user-friendly websites using modern web technologies.
                My skill set blends design and functionality to bring ideas to life across all devices.
              </p>

              <Carousel
                responsive={responsive}
                infinite={true}
                className="owl-carousel owl-theme skill-slider"
              >
                <div className="item">
                  <CircularProgress percentage={70} color="#007bff" label="Web Development" />
                </div>
                <div className="item">
                  <CircularProgress percentage={50} color="#ff6347" label="Web Design" />
                </div>
                <div className="item">
                  <CircularProgress percentage={50} color="#00b894" label="UI/UX Design" />
                </div>
                <div className="item">
                  <CircularProgress percentage={75} color="#f9ca24" label="JavaScript" />
                </div>
                <div className="item">
                  <CircularProgress percentage={75} color="#61dafb" label="React.js" />
                </div>
                <div className="item">
                  <CircularProgress percentage={95} color="#ff9ff3" label="HTML & CSS" />
                </div>
                <div className="item">
                  <CircularProgress percentage={60} color="#6c5ce7" label="Responsive Design" />
                </div>
              </Carousel>
            </div>
          </div>
        </div>
      </div>
      <img className="background-image-left" src={colorSharp} alt="Background" />
    </section>
  );
};
