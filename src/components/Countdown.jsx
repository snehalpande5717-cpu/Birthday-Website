// import React from "react";

// function Countdown() {
//     return(
//         <div className="countdown">
//             <h2>Birthday Countdown⏰</h2>
//             <h3>Coming Soon...</h3>
//         </div>
//     );
// }

// export default Countdown;


import { useState, useEffect } from "react";

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState({});

  useEffect(() => {
    const birthdayDate = new Date("2026-06-24T00:00:00"); // तुमची birthday date

    const timer = setInterval(() => {
      const now = new Date();
      const difference = birthdayDate - now;

      if (difference <= 0) {
        clearInterval(timer);
        setTimeLeft(null);
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor(
          (difference / (1000 * 60 * 60)) % 24
        ),
        minutes: Math.floor(
          (difference / (1000 * 60)) % 60
        ),
        seconds: Math.floor(
          (difference / 1000) % 60
        ),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!timeLeft) {
    return (
      <div className="birthday-live">
        🎉 It's Snehal's Birthday Today! 🎂
      </div>
    );
  }

  return (
    <div className="countdown">
      <h3>🎂 Countdown To Birthday 🎂</h3>

      <div className="timer">
        <div className="box">
          <span>{timeLeft.days}</span>
          <p>Days</p>
        </div>

        <div className="box">
          <span>{timeLeft.hours}</span>
          <p>Hours</p>
        </div>

        <div className="box">
          <span>{timeLeft.minutes}</span>
          <p>Minutes</p>
        </div>

        <div className="box">
          <span>{timeLeft.seconds}</span>
          <p>Seconds</p>
        </div>
      </div>
    </div>

   
  );
}