import { useEffect, useState } from "react";
import "../styles/Home.css";

/* Default slides (fallback) */
const defaultSlides = [
  {
    image: "https://static.vecteezy.com/system/resources/thumbnails/008/020/629/small/banner-web-template-abstract-blue-and-golden-curved-lines-overlapping-layer-design-on-dark-blue-background-luxury-style-vector.jpg",
    title: "Immigration & Visa Consulting",
    desc: "Expert guidance for your global journey",
  },
  {
    image: "https://img.freepik.com/premium-photo/abstract-blue-watercolor-background-photo_1027691-5609.jpg?semt=ais_hybrid&w=740&q=80",
    title: "Study & Work Abroad",
    desc: "Opportunities across top countries",
  },
  {
    image: "https://thumbs.dreamstime.com/b/light-blue-abstract-background-blue-beautiful-color-blue-sample-size-labels-your-business-blue-pattern-posters-light-109003392.jpg",
    title: "Travel With Confidence",
    desc: "End-to-end visa & travel support",
  },
];

const Home = () => {
  const [slides, setSlides] = useState(defaultSlides);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    fetch("https://your-api-url.com/api/sliders")
      .then((res) => res.json())
      .then((data) => {
        if (data && data.length > 0) {
          setSlides(data); // API images
        }
      })
      .catch(() => {
        setSlides(defaultSlides); // fallback
      });
  }, []);

  const prevSlide = () => {
    setCurrent(current === 0 ? slides.length - 1 : current - 1);
  };

  const nextSlide = () => {
    setCurrent(current === slides.length - 1 ? 0 : current + 1);
  };

  return (
    <div className="home">
      <div className="slider">
        <img
          src={slides[current].image}
          alt="slide"
          className="slide-image"
        />

        <div className="slide-content">
          <h1>{slides[current].title}</h1>
          <p>{slides[current].desc}</p>
        </div>

        <button className="arrow left" onClick={prevSlide}>❮</button>
        <button className="arrow right" onClick={nextSlide}>❯</button>
      </div>
    </div>
  );
};

export default Home;