// Skills.jsx
import React from "react";
import { useInView } from "react-intersection-observer";
import { Box, Grid, Card, CardContent, Typography, Chip } from "@mui/material";
import Express from "../assets/express.svg";
import { motion } from "framer-motion";

const skillData = [
  // Languages
  { name: "JavaScript", img: "https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png" },
  { name: "TypeScript", img: "https://cdn.worldvectorlogo.com/logos/typescript.svg" },
  { name: "C++", img: "https://cdn.worldvectorlogo.com/logos/c.svg" },
  { name: "Golang", img: "https://cdn.worldvectorlogo.com/logos/go-2.svg" },

  // Frontend
  { name: "React", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "Next.js", img: "https://cdn.worldvectorlogo.com/logos/nextjs-2.svg" },
  { name: "Redux", img: "https://cdn.worldvectorlogo.com/logos/redux.svg" },
  { name: "Material UI", img: "https://cdn.worldvectorlogo.com/logos/material-ui-1.svg" },
  { name: "HTML5", img: "https://cdn.worldvectorlogo.com/logos/html-1.svg" },
  { name: "CSS", img: "https://cdn.worldvectorlogo.com/logos/css-3.svg" },

  // Backend
  { name: "Node.js", img: "https://cdn.worldvectorlogo.com/logos/nodejs-icon.svg" },
  { name: "Express.js", img: Express },

  // Databases
  { name: "MongoDB", img: "https://cdn.worldvectorlogo.com/logos/mongodb-icon-1.svg" },
  { name: "PostgreSQL", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },

  // Messaging / Infra
  { name: "Apache Kafka", img: "https://cdn.worldvectorlogo.com/logos/kafka.svg" },
  { name: "Docker", img: "https://cdn.worldvectorlogo.com/logos/docker.svg" },
  { name: "Firebase", img: "https://cdn.worldvectorlogo.com/logos/firebase-2.svg" },
];



const Skills = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 30,
      scale: 0.8
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <Box 
      ref={ref}
      sx={{ 
        bgcolor: "#121212", 
        py: { xs: 4, md: 8 }, 
        px: 3,
        minHeight: "80vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: -30 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <Typography 
          variant="h3" 
          color="primary" 
          sx={{ 
            mb: 2, 
            textAlign: "center",
            fontWeight: "bold",
            fontSize: { xs: "2rem", md: "3rem" },
          }}
        >
          Technical Skills
        </Typography>
        <Typography
          variant="h6"
          color="text.secondary"
          sx={{ 
            textAlign: "center", 
            mb: 6,
            fontSize: { xs: "1rem", md: "1.25rem" },
          }}
        >
          Technologies I work with
        </Typography>
      </motion.div>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        style={{ width: "100%" }}
      >
        <Grid container spacing={3} justifyContent="center">
          {skillData.map((skill, index) => (
            <Grid item xs={6} sm={4} md={3} lg={2} key={index}>
              <motion.div
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.05,
                  y: -5,
                  transition: { duration: 0.3 }
                }}
                whileTap={{ scale: 0.95 }}
              >
                <Card
                  sx={{
                    bgcolor: "#1E1E1E",
                    color: "white",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    py: 3,
                    px: 2,
                    textAlign: "center",
                    height: "100%",
                    borderRadius: 3,
                    border: "1px solid rgba(144, 202, 249, 0.1)",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      backgroundColor: "#2d2d2d",
                      boxShadow: "0 8px 32px rgba(144, 202, 249, 0.2)",
                      borderColor: "rgba(144, 202, 249, 0.3)",
                    },
                  }}
                  elevation={0}
                >
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <img
                      src={skill.img}
                      alt={skill.name}
                      style={{ 
                        width: "60px", 
                        height: "60px", 
                        marginBottom: "16px",
                        filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.3))"
                      }}
                    />
                  </motion.div>
                  <CardContent sx={{ padding: "0 !important" }}>
                    <Typography 
                      variant="body1" 
                      sx={{ 
                        fontWeight: "bold",
                        fontSize: "0.9rem",
                      }}
                    >
                      {skill.name}
                    </Typography>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </motion.div>
    </Box>
  );
};

export default Skills;
