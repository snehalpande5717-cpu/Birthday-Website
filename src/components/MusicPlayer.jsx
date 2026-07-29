import React from "react";

const MusicPlayer = () => {
  return (
    <section className="section">
      <h2>Birthday Music 🎵</h2>

      <audio controls loop>
        <source src="/03 Beyond - AShamaluevMusic.mp3" type="audio/mp3" />
      </audio>
    </section>
  );
};

export default MusicPlayer;