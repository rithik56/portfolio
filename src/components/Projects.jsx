import React from "react";
import { useInView } from "react-intersection-observer";
import { 
  Box, 
  Typography, 
  Card, 
  CardContent, 
  CardMedia, 
  Chip, 
  IconButton,
  Button
} from "@mui/material";
import { 
  GitHub, 
  Launch,
  Code,
  Web,
  Storage,
  MobileFriendly
} from "@mui/icons-material";
import { motion } from "framer-motion";

const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "A full-stack e-commerce solution with real-time inventory management, payment processing, and admin dashboard.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    technologies: ["React", "Node.js", "MongoDB", "Stripe"],
    category: "Full Stack",
    githubUrl: "https://github.com/rithik56",
    liveUrl: "https://example.com",
    icon: <Web sx={{ fontSize: 40 }} />
  },
  {
    id: 2,
    title: "Task Management App",
    description: "A collaborative task management application with real-time updates, team collaboration features, and progress tracking.",
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    technologies: ["React Native", "Firebase", "Redux"],
    category: "Mobile",
    githubUrl: "https://github.com/rithik56",
    liveUrl: "https://example.com",
    icon: <MobileFriendly sx={{ fontSize: 40 }} />
  },
  {
    id: 3,
    title: "Data Analytics Dashboard",
    description: "Interactive dashboard for data visualization with real-time analytics, charts, and reporting capabilities.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    technologies: ["React", "D3.js", "Python", "PostgreSQL"],
    category: "Data Science",
    githubUrl: "https://github.com/rithik56",
    liveUrl: "https://example.com",
    icon: <Storage sx={{ fontSize: 40 }} />
  },
  {
    id: 4,
    title: "AI Chat Assistant",
    description: "An intelligent chat assistant powered by machine learning for customer support and automated responses.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    technologies: ["Python", "TensorFlow", "React", "FastAPI"],
    category: "AI/ML",
    githubUrl: "https://github.com/rithik56",
    liveUrl: "https://example.com",
    icon: <Code sx={{ fontSize: 40 }} />
  }
];

const Projects = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.9
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const titleVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  return (
    <Box
      ref={ref}
      sx={{
        padding: { xs: 3, md: 6 },
        backgroundColor: "#121212",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      <motion.div
        variants={titleVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        <Typography
          variant="h3"
          align="center"
          gutterBottom
          sx={{
            color: "#90caf9",
            fontWeight: "bold",
            mb: 2,
            fontSize: { xs: "2rem", md: "3rem" },
          }}
        >
          Featured Projects
        </Typography>
        <Typography
          variant="h6"
          align="center"
          color="text.secondary"
          sx={{ mb: 6, fontSize: { xs: "1rem", md: "1.25rem" } }}
        >
          Showcasing my latest work and innovations
        </Typography>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        style={{ width: "100%" }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(auto-fit, minmax(350px, 1fr))",
              md: "repeat(auto-fit, minmax(400px, 1fr))",
            },
            gap: 4,
            maxWidth: "1400px",
            margin: "0 auto",
          }}
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.03,
                transition: { duration: 0.3 }
              }}
              whileTap={{ scale: 0.98 }}
            >
              <Card
                sx={{
                  height: "100%",
                  backgroundColor: "#1e1e1e",
                  color: "#ffffff",
                  borderRadius: 4,
                  overflow: "hidden",
                  boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
                  transition: "all 0.3s ease-in-out",
                  "&:hover": {
                    boxShadow: "0 12px 48px rgba(144, 202, 249, 0.2)",
                    transform: "translateY(-8px)",
                  },
                }}
              >
                <Box sx={{ position: "relative", overflow: "hidden" }}>
                  <CardMedia
                    component="img"
                    height="200"
                    image={project.image}
                    alt={project.title}
                    sx={{
                      transition: "transform 0.5s ease",
                      "&:hover": {
                        transform: "scale(1.1)",
                      },
                    }}
                  />
                  <Box
                    sx={{
                      position: "absolute",
                      top: 16,
                      right: 16,
                      backgroundColor: "rgba(0, 0, 0, 0.7)",
                      borderRadius: "50%",
                      padding: 1,
                      color: "#90caf9",
                    }}
                  >
                    {project.icon}
                  </Box>
                </Box>

                <CardContent sx={{ padding: 3 }}>
                  <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 2 }}>
                    <Typography
                      variant="h5"
                      component="h3"
                      sx={{
                        color: "#90caf9",
                        fontWeight: "bold",
                        fontSize: "1.25rem",
                      }}
                    >
                      {project.title}
                    </Typography>
                    <Chip
                      label={project.category}
                      size="small"
                      sx={{
                        backgroundColor: "#90caf9",
                        color: "#121212",
                        fontWeight: "bold",
                      }}
                    />
                  </Box>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mb: 3, lineHeight: 1.6 }}
                  >
                    {project.description}
                  </Typography>

                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 3 }}>
                    {project.technologies.map((tech) => (
                      <Chip
                        key={tech}
                        label={tech}
                        size="small"
                        variant="outlined"
                        sx={{
                          borderColor: "#90caf9",
                          color: "#90caf9",
                          "&:hover": {
                            backgroundColor: "#90caf9",
                            color: "#121212",
                          },
                        }}
                      />
                    ))}
                  </Box>

                  <Box sx={{ display: "flex", gap: 2 }}>
                    <Button
                      variant="contained"
                      startIcon={<Launch />}
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{
                        backgroundColor: "#90caf9",
                        color: "#121212",
                        "&:hover": {
                          backgroundColor: "#6bb6ff",
                          transform: "translateY(-2px)",
                        },
                        transition: "all 0.3s ease",
                      }}
                      size="small"
                    >
                      Live Demo
                    </Button>
                    <IconButton
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{
                        color: "#90caf9",
                        border: "1px solid #90caf9",
                        "&:hover": {
                          backgroundColor: "#90caf9",
                          color: "#121212",
                          transform: "translateY(-2px)",
                        },
                        transition: "all 0.3s ease",
                      }}
                    >
                      <GitHub />
                    </IconButton>
                  </Box>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </Box>
      </motion.div>

      <motion.div
        variants={itemVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        style={{ marginTop: "4rem", textAlign: "center" }}
      >
        <Button
          variant="outlined"
          href="https://github.com/rithik56"
          target="_blank"
          rel="noopener noreferrer"
          sx={{
            borderColor: "#90caf9",
            color: "#90caf9",
            px: 4,
            py: 1.5,
            "&:hover": {
              backgroundColor: "#90caf9",
              color: "#121212",
              borderColor: "#90caf9",
              transform: "translateY(-2px)",
            },
            transition: "all 0.3s ease",
          }}
        >
          View All Projects on GitHub
        </Button>
      </motion.div>
    </Box>
  );
};

export default Projects;