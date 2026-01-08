import React from "react";
import { Box } from "@mui/material";
import { motion } from "framer-motion";

const AnimatedBackground = () => {
  const floatingElements = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    size: Math.random() * 4 + 2,
    duration: Math.random() * 20 + 10,
    delay: Math.random() * 5,
    x: Math.random() * 100,
    y: Math.random() * 100,
  }));

  return (
    <Box
      sx={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: -1,
        overflow: "hidden",
        background: "linear-gradient(135deg, #121212 0%, #1e1e1e 50%, #2d2d2d 100%)",
      }}
    >
      {floatingElements.map((element) => (
        <motion.div
          key={element.id}
          style={{
            position: "absolute",
            width: `${element.size}px`,
            height: `${element.size}px`,
            backgroundColor: "rgba(144, 202, 249, 0.3)",
            borderRadius: "50%",
            left: `${element.x}%`,
            top: `${element.y}%`,
          }}
          animate={{
            y: [0, -100, 0],
            x: [0, Math.random() * 50 - 25, 0],
            opacity: [0.3, 0.8, 0.3],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: element.duration,
            repeat: Infinity,
            delay: element.delay,
            ease: "easeInOut",
          }}
        />
      ))}
      
      {/* Gradient orbs for depth */}
      <motion.div
        style={{
          position: "absolute",
          width: "300px",
          height: "300px",
          background: "radial-gradient(circle, rgba(144, 202, 249, 0.1) 0%, transparent 70%)",
          borderRadius: "50%",
          top: "20%",
          left: "10%",
        }}
        animate={{
          x: [0, 50, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      <motion.div
        style={{
          position: "absolute",
          width: "400px",
          height: "400px",
          background: "radial-gradient(circle, rgba(244, 143, 177, 0.08) 0%, transparent 70%)",
          borderRadius: "50%",
          bottom: "10%",
          right: "5%",
        }}
        animate={{
          x: [0, -40, 0],
          y: [0, 40, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </Box>
  );
};

export default AnimatedBackground;