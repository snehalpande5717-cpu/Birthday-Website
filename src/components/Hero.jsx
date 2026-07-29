// import { useState } from "react";
// import "./Hero.css";

// export default function Hero() {
//   const [playing, setPlaying] = useState(false);

//   const toggleMusic = () => {
//     const audio = document.getElementById("birthdayMusic");

//     if (!playing) {
//       audio.play();
//       setPlaying(true);
//     } else {
//       audio.pause();
//       setPlaying(false);
//     }
//   };

//   return (
//     <section className="hero">

//       {/* Floating Balloons */}
//       <div className="balloon balloon1">🎈</div>
//       <div className="balloon balloon2">🎈</div>
//       <div className="balloon balloon3">🎈</div>
//       <div className="balloon balloon4">🎈</div>

//       {/* Confetti */}
//       <div className="confetti"></div>

//       <div className="glass-card">

//         <img
//           src="/image copy 4.png"
//           alt="Snehal"
//           className="profile-img"
//         />

//         <h1>
//           🎂 HAPPY BIRTHDAY <span>SNEHAL</span> 🎂
//         </h1>

//         <div className="typing-container">
//           <span className="typing">
//             Dream Big • Work Hard • Stay Positive • Shine Forever ✨
//           </span>
//         </div>

//         <button className="music-btn" onClick={toggleMusic}>
//           {playing ? "⏸ Pause Music" : "🎵 Play Music"}
//         </button>

//         <audio id="birthdayMusic" loop>
//           <source src="/birthday-song.mp3" type="audio/mpeg" />
//         </audio>

//       </div>

//       {/* Scroll Down */}
//       <div className="scroll-indicator">
//         ↓ Scroll To Memories ↓
//       </div>

//     </section>
//   );
// }


import { motion } from "framer-motion";

const Hero = () => {
    return (
        <section className="hero">
                 <h1>✨ HAPPY BIRTHDAY ✨</h1>

            <motion.img src="/image copy 4.png" alt="Snehal" className="profile-img" initial={{ scale:0}} animate={{scale:1}} transition={{duration:1}} />

            <h2>👑 SNEHAL 👑</h2>

            <motion.h2 initial={{opacity:0}} animate={{opacity:1}}>
                ✨ Celebrating Special Day ✨
            </motion.h2>

            <p>Dream Big * Work Hard * Stay Positive *  Shine Forever✨</p>
        </section>
    );
};

export default Hero;