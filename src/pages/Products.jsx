import React, { useState, useEffect } from "react";
import "./Products.css";
import Material_2 from "../assets/Material_2.jpg";
import Material_3 from "../assets/Material_3.jpg";
import Material_4 from "../assets/Material_4.jpg";
import Material_6 from "../assets/Material_6.jpg";

export default function Products() {
  const photos = [
    { id: 2, img: Material_2, title: "Soda Feldspar Powder" },
    { id: 3, img: Material_3, title: "Soda Feldspar Powder" },
    { id: 4, img: Material_4, title: "Soda Feldspar Powder" },
    { id: 6, img: Material_6, title: "Soda Feldspar Powder" },
  ];

  const [fullscreenPhoto, setFullscreenPhoto] = useState(null);

  useEffect(() => {
    if (fullscreenPhoto) {
      document.body.style.overflow = "hidden"; // Disable scroll
    } else {
      document.body.style.overflow = "auto"; // Enable scroll
    }
    return () => {
      document.body.style.overflow = "auto"; // Cleanup on unmount
    };
  }, [fullscreenPhoto]);

  // Open modal on double click
  const openFullscreen = (img) => {
    setFullscreenPhoto(img);
  };

  // Close modal
  const closeFullscreen = () => {
    setFullscreenPhoto(null);
  };

  return (
    <div className="products">
      <h2>Soda Feldspar Powder</h2>
      <div className="product-grid">
        {photos.map(({ id, img }) => (
          <div
            key={id}
            className={`product-item ${
              id === 2
                ? "main-photo-top"
                : id === 6
                ? "main-photo-bottom"
                : id === 3
                ? "small-photo-left"
                : "small-photo-right"
            }`}
            onDoubleClick={() => openFullscreen(img)}
            title="Double click to view"
          >
            <img src={img} alt={`Material ${id}`} />
          </div>
        ))}
      </div>

      {fullscreenPhoto && (
        <div className="fullscreen-overlay" onClick={closeFullscreen}>
          <div
            className="fullscreen-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button className="close-btn" onClick={closeFullscreen}>
              &times;
            </button>
            <img src={fullscreenPhoto} alt="Fullscreen material" />
          </div>
        </div>
      )}
    </div>
  );
}
