import React from "react";
import { useInView } from "react-intersection-observer";
import { Box, Typography, Button, Paper } from "@mui/material";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GitHubIcon from "@mui/icons-material/GitHub";
import MailIcon from "@mui/icons-material/Mail";
import { motion } from "framer-motion";

const Contact = () => {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  const contactItems = [
    {
      name: "LinkedIn",
      icon: <LinkedInIcon sx={{ fontSize: 32 }} />,
      url: "https://www.linkedin.com/in/rithik56",
      color: "#0077b5",
    },
    {
      name: "GitHub",
      icon: <GitHubIcon sx={{ fontSize: 32 }} />,
      url: "https://github.com/rithik56",
      color: "#333",
    },
    {
      name: "Email",
      icon: <MailIcon sx={{ fontSize: 32 }} />,
      url: "mailto:rithik19901998@gmail.com",
      color: "#ea4335",
    },
  ];

  return (
    <Box
      ref={ref}
      id="contact"
      sx={{
        backgroundColor: "#121212",
        color: "#ffffff",
        padding: { xs: 4, md: 8 },
        textAlign: "center",
        minHeight: "60vh",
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
          sx={{
            color: "#90caf9",
            fontWeight: "bold",
            mb: 2,
            fontSize: { xs: "2rem", md: "3rem" },
          }}
        >
          Let's Connect
        </Typography>
        <Typography
          variant="h6"
          color="text.secondary"
          sx={{ mb: 6, fontSize: { xs: "1rem", md: "1.25rem" } }}
        >
          I'm always interested in new opportunities and collaborations
        </Typography>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <Paper
          elevation={0}
          sx={{
            backgroundColor: "#1e1e1e",
            padding: 4,
            borderRadius: 4,
            border: "1px solid rgba(144, 202, 249, 0.1)",
            maxWidth: 600,
            margin: "0 auto",
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              gap: 4,
              flexWrap: "wrap",
            }}
          >
            {contactItems.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                whileHover={{ 
                  scale: 1.1,
                  y: -5,
                }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  variant="outlined"
                  startIcon={item.icon}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{
                    borderColor: item.color,
                    color: item.color,
                    px: 3,
                    py: 1.5,
                    textTransform: "none",
                    fontSize: "1rem",
                    fontWeight: "bold",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      backgroundColor: item.color,
                      color: "#ffffff",
                      borderColor: item.color,
                      transform: "translateY(-2px)",
                      boxShadow: `0 8px 25px ${item.color}40`,
                    },
                  }}
                >
                  {item.name}
                </Button>
              </motion.div>
            ))}
          </Box>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mt: 4, fontStyle: "italic" }}
          >
            Feel free to reach out for collaborations, opportunities, or just to say hello!
          </Typography>
        </Paper>
      </motion.div>
      </Box>
  );
};

export default Contact;
