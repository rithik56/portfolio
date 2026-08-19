import React from "react";

import { useInView } from "react-intersection-observer";
import { Box, Typography, Avatar, Paper } from "@mui/material";
import { motion } from "framer-motion";

// Replace this with the image URL you want to use for uniqueness
const taglineImageUrl = "/images/profile.jpeg";

const About = () => {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 4,
        padding: { xs: 3, md: 6 },
        backgroundColor: "#121212",
        minHeight: "60vh",
      }}
    >
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <Avatar
          src={taglineImageUrl}
          alt="Rithik Agarwal"
          sx={{ 
            width: { xs: 80, md: 120 }, 
            height: { xs: 80, md: 120 },
            border: "3px solid #90caf9",
            boxShadow: "0 0 20px rgba(144, 202, 249, 0.3)",
          }}
        />
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        style={{ flex: 1 }}
      >
        <Paper
          elevation={0}
          sx={{
            backgroundColor: "#1e1e1e",
            padding: 4,
            borderRadius: 4,
            border: "1px solid rgba(144, 202, 249, 0.1)",
          }}
        >
          <Typography 
            variant="h4" 
            sx={{ 
              color: "#90caf9", 
              fontWeight: "bold",
              mb: 2,
              fontSize: { xs: "1.5rem", md: "2rem" },
            }}
          >
            About Me
          </Typography>
          <Typography 
            variant="body1" 
            color="text.secondary"
            sx={{ 
              lineHeight: 1.7,
              fontSize: { xs: "1rem", md: "1.1rem" },
            }}
          >
            I am a passionate Senior Software Engineer with 4 years of experience building scalable, high-performance web applications across the full stack. From owning end-to-end feature delivery to designing payment systems handling 1M+ daily transactions, I thrive on solving complex problems and creating impactful digital experiences that make a difference.
          </Typography>
          <Box sx={{ mt: 3 }}>
            <Typography 
              variant="body2" 
              color="primary"
              sx={{ 
                fontStyle: "italic",
                opacity: 0.8,
              }}
            >
              "Code is my canvas, innovation is my art."
            </Typography>
          </Box>
        </Paper>
      </motion.div>
    </Box>
    </motion.div>
  );
};

export default About;
