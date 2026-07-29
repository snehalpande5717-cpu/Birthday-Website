import React from "react";

const photos = [
  "/image.png",
  "/image copy 11.png",
  "/image copy 10.png",
  "/image copy 9.png",
  "/image copy 8.png",
  "/image copy 7.png",
  "/image copy 2.png",
  "/image copy 3.png",
  "/image copy 5.png",
  "/image copy 6.png",
  "/image copy.png",
  "/image copy 4.png"
];

const Gallery = () => {
  return (
    <section className="section">
      <h2>My Memories 📸</h2>

      <div className="gallery">
        {photos.map((img, index) => (
          <img key={index} src={img} alt="" />
        ))}
      </div>
    </section>
  );
};

export default Gallery;