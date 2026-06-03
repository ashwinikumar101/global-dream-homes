import { useState, useEffect } from "react";

function BackgroundSlider({ children }) {

  const images = [

    // Luxury Villa
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",

    // Happy Family Home
    "https://images.unsplash.com/photo-1560518883-ce09059eeffa",

    // Modern Apartment
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c",

    // Luxury House
    "https://images.unsplash.com/photo-1570129477492-45c003edd2be",

    // Beach House
    "https://images.unsplash.com/photo-1560185007-c5ca9d2c014d"

  ];

  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {

    const interval = setInterval(() => {

      setCurrentImage(
        (prev) => (prev + 1) % images.length
      );

    }, 5000);

    return () => clearInterval(interval);

  }, []);

  return (

    <div
      style={{
        minHeight: "100vh",
        backgroundImage: `url(${images[currentImage]})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        transition: "all 1.5s ease-in-out"
      }}
    >

      <div
        style={{
          background:
            "linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55))",
          minHeight: "100vh"
        }}
      >

        {children}

      </div>

    </div>

  );

}

export default BackgroundSlider;