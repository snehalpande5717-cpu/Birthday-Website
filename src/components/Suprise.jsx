import { useState } from "react";
import Confetti from "react-confetti";

const Surprise = () => {
  const [show, setShow] = useState(false);

  return (
    <section className="section">
      {show && <Confetti />}

      <button
        className="btn"
        onClick={() => setShow(true)}
      >
        🎁 Open Surprise
      </button>

      {show && (
        <h1 className="birthday-text">
          🎉 Happy Birthday Snehal 🎉
        </h1>
      )}
    </section>
  );
};

export default Surprise;