/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles } from 'lucide-react';

const LYRICS = [
  { text: "Itna bata doon tujhko", duration: 2.5 },
  { text: "Chaahat pe apni mujhko", duration: 2.5 },
  { text: "Yun tto nahi ikhtiyaar", duration: 3.0 },
  { text: "Phir bhi yeh socha dil ne", duration: 2.5 },
  { text: "Ab jo laga hoon milne", duration: 2.5 },
  { text: "Poochhu tujhe ek baar", duration: 3.5 },
];

const RotatingFlower = ({ position, delay = 0 }: { position: string, delay?: number }) => (
  <motion.div
    className={`absolute ${position} w-48 h-48 md:w-80 md:h-80 opacity-20 pointer-events-none z-0`}
    animate={{ rotate: 360 }}
    transition={{ duration: 20, repeat: Infinity, ease: "linear", delay }}
  >
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-white">
      {/* More accurate flower shape based on the image */}
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <path
          key={angle}
          d="M50 50 C60 30 70 10 50 0 C30 10 40 30 50 50"
          fill="rgba(255,255,255,0.1)"
          transform={`rotate(${angle} 50 50)`}
        />
      ))}
      {[30, 90, 150, 210, 270, 330].map((angle) => (
        <path
          key={angle}
          d="M50 50 C55 40 60 30 50 25 C40 30 45 40 50 50"
          fill="rgba(255,255,255,0.05)"
          transform={`rotate(${angle} 50 50)`}
        />
      ))}
    </svg>
  </motion.div>
);

const LightLeak = () => (
  <motion.div
    className="absolute inset-0 pointer-events-none z-0"
    animate={{ 
      background: [
        "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.05) 0%, transparent 50%)",
        "radial-gradient(circle at 80% 80%, rgba(255,255,255,0.05) 0%, transparent 50%)",
        "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.05) 0%, transparent 50%)",
      ]
    }}
    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
  />
);

const FloatingParticles = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden">
    {[...Array(20)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute w-1 h-1 bg-white/20 rounded-full"
        initial={{ 
          x: Math.random() * 100 + "%", 
          y: Math.random() * 100 + "%",
          opacity: 0 
        }}
        animate={{ 
          y: [null, "-20%"],
          opacity: [0, 1, 0]
        }}
        transition={{ 
          duration: Math.random() * 5 + 5, 
          repeat: Infinity, 
          delay: Math.random() * 5 
        }}
      />
    ))}
  </div>
);

const FireworkHeart = () => {
  return (
    <div className="relative flex items-center justify-center">
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ 
          scale: [0, 1.8, 0],
          opacity: [0, 1, 0],
        }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute"
      >
        <Heart size={240} fill="#ff4d4d" className="text-red-500 blur-sm" />
      </motion.div>
      
      {/* Exploding particles */}
      {[...Array(24)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
          animate={{ 
            x: Math.cos((i * 15 * Math.PI) / 180) * (Math.random() * 150 + 150),
            y: Math.sin((i * 15 * Math.PI) / 180) * (Math.random() * 150 + 150),
            opacity: 0,
            scale: 0,
            rotate: Math.random() * 360
          }}
          transition={{ duration: 1.5, delay: 0.6, ease: "easeOut" }}
          className="absolute"
        >
          <Sparkles size={16} className="text-yellow-400" />
        </motion.div>
      ))}
    </div>
  );
};

export default function App() {
  const [step, setStep] = useState(1);
  const [lyricIndex, setLyricIndex] = useState(-1);
  const [showFinal, setShowFinal] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (step === 3 && lyricIndex < LYRICS.length) {
      if (lyricIndex === -1) {
        setLyricIndex(0);
        // Play music when lyrics start
        if (audioRef.current) {
          audioRef.current.play().catch(e => console.log("Audio play failed:", e));
        }
        return;
      }
      
      const timer = setTimeout(() => {
        if (lyricIndex < LYRICS.length - 1) {
          setLyricIndex(prev => prev + 1);
        } else {
          setStep(4);
        }
      }, LYRICS[lyricIndex].duration * 1000);

      return () => clearTimeout(timer);
    }
  }, [step, lyricIndex]);

  useEffect(() => {
    if (step === 4) {
      const timer = setTimeout(() => {
        setShowFinal(true);
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [step]);

  return (
    <div className="relative w-full h-screen bg-[#0a0a0a] flex flex-col items-center justify-center overflow-hidden font-caveat">
      {/* Hidden Audio Element */}
      <audio ref={audioRef} src="/bgm.mp3" loop />

      {/* Background Elements */}
      <LightLeak />
      <FloatingParticles />
      <RotatingFlower position="top-[-40px] left-[-40px]" delay={0} />
      <RotatingFlower position="top-[-40px] right-[-40px]" delay={2} />
      <RotatingFlower position="bottom-[-40px] left-[-40px]" delay={4} />
      <RotatingFlower position="bottom-[-40px] right-[-40px]" delay={6} />

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2, filter: "blur(10px)" }}
            className="text-center z-10 px-4"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <img 
                src="https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExNWV3NnVhYWwxYnVwMnAwbGlkd25naGR1YWVra2NnbXhuYTVkajFvbiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/z1HitrABsfTgs/giphy.gif" 
                alt="cute sticker"
                className="w-24 h-24 md:w-32 md:h-32 mx-auto mb-6 rounded-2xl shadow-2xl shadow-pink-500/20"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <h1 className="text-3xl md:text-5xl text-white mb-8 drop-shadow-lg">
              Hey madam ji, I wanna say something...
            </h1>
            <motion.button
              whileHover={{ scale: 1.1, boxShadow: "0 0 25px rgba(239, 68, 68, 0.5)" }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setStep(2)}
              className="px-8 py-3 bg-red-500 text-white rounded-full text-xl md:text-2xl shadow-lg shadow-red-500/50 transition-all border-2 border-red-400/30"
            >
              Yes, show me!
            </motion.button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
            className="text-center z-10 px-4"
          >
            <h1 className="text-4xl md:text-6xl text-white mb-12 drop-shadow-2xl">
              Are you sure madam jii?
            </h1>
            <motion.button
              whileHover={{ scale: 1.15, boxShadow: "0 0 35px rgba(220, 38, 38, 0.6)" }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setStep(3)}
              className="px-10 py-4 bg-red-600 text-white rounded-full text-2xl md:text-3xl shadow-xl shadow-red-600/50 transition-all border-2 border-red-500/40 font-bold"
            >
              Yes yes!
            </motion.button>
          </motion.div>
        )}

        {step === 3 && lyricIndex >= 0 && (
          <motion.div
            key={`lyric-${lyricIndex}`}
            initial={{ opacity: 0, scale: 0.3, filter: "blur(20px)", y: 20 }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)", y: 0 }}
            exit={{ opacity: 0, scale: 1.8, filter: "blur(20px)", y: -20 }}
            transition={{ duration: 1, ease: "circOut" }}
            className="text-center z-10 px-4"
          >
            <p className="text-4xl md:text-7xl text-white font-indie tracking-wider drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]">
              {LYRICS[lyricIndex].text}
            </p>
          </motion.div>
        )}

        {step === 4 && (
          <motion.div
            key="step4"
            className="flex flex-col items-center justify-center z-10 px-4"
          >
            {!showFinal ? (
              <FireworkHeart />
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.5, filter: "blur(10px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                className="text-center"
              >
                <motion.div
                  animate={{ 
                    scale: [1, 1.3, 1],
                    rotate: [0, 5, -5, 0]
                  }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="mb-8"
                >
                  <Heart size={100} fill="#ff4d4d" className="text-red-500 mx-auto drop-shadow-[0_0_30px_rgba(255,77,77,0.6)]" />
                </motion.div>
                <h1 className="text-5xl md:text-7xl text-white drop-shadow-[0_0_25px_rgba(255,255,255,0.6)] leading-tight mb-8">
                  I love you malkin ji ❤️
                </h1>
                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setStep(5)}
                  className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl text-lg md:text-xl border border-white/20 backdrop-blur-sm transition-all"
                >
                  One last gift for you, open it!
                </motion.button>
              </motion.div>
            )}
          </motion.div>
        )}

        {step === 5 && (
          <motion.div
            key="step5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 bg-black flex items-center justify-center"
          >
            <img 
              src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExeWhtZWYwbWVuMzJtMDdrdDlmOGRpNDc2dWh2aTNsbGZkdGU1cWplMSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/MDJ9IbxxvDUQM/giphy.gif" 
              alt="final gift"
              className="w-full h-full object-cover md:object-contain"
              referrerPolicy="no-referrer"
            />
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 3 }}
              onClick={() => setStep(4)}
              className="absolute top-6 right-6 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-all"
            >
              <Sparkles size={24} />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Watermark */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        className="absolute bottom-6 text-white/60 text-sm md:text-base font-indie z-20"
      >
        made with ❤️ by @sidh.css
      </motion.div>

      {/* Atmospheric overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/40 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)] pointer-events-none" />
    </div>
  );
}
