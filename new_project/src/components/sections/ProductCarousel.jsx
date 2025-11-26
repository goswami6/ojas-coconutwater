import { useState } from 'react';
import Carousel from 'react-bootstrap/Carousel';
import 'bootstrap/dist/css/bootstrap.min.css';

// Import your local images
import firstSlide from "../../assets/about/banner.jpg";
import secondSlide from "../../assets/about/banner2.jpg";
import thirdSlide from "../../assets/about/banner3.jpg";

function ControlledCarousel() {
  const [index, setIndex] = useState(0);

  const handleSelect = (selectedIndex) => {
    setIndex(selectedIndex);
  };

  const images = [
    { src: firstSlide, alt: 'First Slide' },
    { src: secondSlide, alt: 'Second Slide' },
    { src: thirdSlide, alt: 'Third Slide' },
  ];

  return (
    <div
  style={{
    margin: '50px auto',
    
    overflow: 'hidden',
    maxWidth: '1500px', // maximum width for large screens
    width: '100%',      // full width of the screen/container
    backgroundColor: '#f9f9f9',
  }}
>

      <Carousel
        activeIndex={index}
        onSelect={handleSelect}
        nextIcon={
          <span
            aria-hidden="true"
            className="carousel-control-next-icon"
            style={{ backgroundColor: '#1C5D32', borderRadius: '50%' }}
          />
        }
        prevIcon={
          <span
            aria-hidden="true"
            className="carousel-control-prev-icon"
            style={{ backgroundColor: '#1C5D32', borderRadius: '50%' }}
          />
        }
      >
        {images.map((img, idx) => (
          <Carousel.Item key={idx}>
            <img
              src={img.src}
              alt={img.alt}
              style={{
                width: '100%',
                height: '100%', // you can adjust height or make it dynamic
                objectFit: 'cover',
                borderRadius: '10px',
              }}
            />
          </Carousel.Item>
        ))}
      </Carousel>
    </div>
  );
}

export default ControlledCarousel;
