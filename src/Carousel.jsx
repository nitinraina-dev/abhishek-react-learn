import React, { useRef } from "react";

export default function Carousel() {
  const carouselRef = useRef(null);

  const scrollLeft = () => {
    console.log(carouselRef.current)
    carouselRef.current.scrollBy({
      left: -300,
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    carouselRef.current.scrollBy({
      left: 300,
      behavior: "smooth",
    });
  };

  const images = [
    "https://picsum.photos/300/200?1",
    "https://picsum.photos/300/200?2",
    "https://picsum.photos/300/200?3",
    "https://picsum.photos/300/200?4",
    "https://picsum.photos/300/200?5",
  ];

  return (
    <div style={{ textAlign: "center", margin: "40px auto" }}>
      <h2>🖼️ useRef Carousel</h2>
      <div style={{ display: "flex", justifyContent: "center", gap: "20px" }}>
        <button onClick={scrollLeft}>⬅️</button>

        <div
          ref={carouselRef}
          style={{
            display: "flex",
            overflowX: "auto",
            scrollBehavior: "smooth",
            gap: "10px",
            width: "320px",
            background:"red"
          }}
        >
          {images.map((src, index) => (
            <img
              key={index}
              src={src}
              alt={`Slide ${index + 1}`}
              style={{
                width: "300px",
                height: "200px",
                borderRadius: "10px",
                flexShrink: 0,
              }}
            />
          ))}
        </div>

        <button onClick={scrollRight}>➡️</button>
      </div>
    </div>
  );
}
