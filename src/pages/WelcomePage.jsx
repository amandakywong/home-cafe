import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FireSparks } from "../components/Spark";
import { LampGlow } from "../components/LampGlow"

const WelcomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-4 bg-rabbit h-98 w-full bg-cover bg-center overflow-hidden">
      {/* Cloud overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-[url('/img/cloudlayer.png')] bg-repeat-x bg-contain animate-cloudPan z-10 pointer-events-none"></div>
      {/* Sparks */}
      <FireSparks
        xOffset={90}
        yOffset={260}
        count={50}
        size={4}
        color="bg-orange-500"
      />
      {/* Lamp glow */}
      <LampGlow xOffset={360} yOffset={350} size={3} />
      {/* Main content */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-20 text-center max-w-md w-full"
      >
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="font-dmserif text-5xl font-bold text-cafe-beige mb-4"
        >
          Welcome to
        </motion.h1>
        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="font-dmserif text-4xl font-bold text-cafe-beige mb-8"
        >
          Amanda's home cafe
        </motion.h2>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/menu")}
          className="font-dmserif btn-primary text-xl px-12 py-4"
        >
          ~ menu ~
        </motion.button>
      </motion.div>
    </div>
  );
};

export default WelcomePage;
