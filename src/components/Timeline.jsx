import React from "react";

const Timeline = () => {
  const journey = [
    "School Life 🎒",
    "College Journey 🎓",
    "My First Job 💻",
    "Learning MERN Stack Journey 🚀",
    "Future Software Engineer ✨",
  ];

  return (
    <section className="section">
      <h2>My Journey</h2>

      {journey.map((item, index) => (
        <div key={index} className="card">
          {item}
        </div>
      ))}
    </section>
  );
};

export default Timeline;