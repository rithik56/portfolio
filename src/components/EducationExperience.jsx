import React from "react";
import { useInView } from "react-intersection-observer";
import { Grid, Card, CardContent, Typography, Box, Chip } from "@mui/material";
import { motion } from "framer-motion";

const educationData = [
  {
    degree: "B.Tech CSE",
    institute: "University School of Information, Communication & Technology",
    location: "Delhi, India",
    duration: "Aug 2018 - Jul 2022",
  },
];

const experienceData = [
  {
    role: "Software Developer",
    company: "Freecharge",
    location: "Remote",
    duration: "Sep 2023 – Present",
    details: [
      "Developed and maintained React/TypeScript frontend components across multiple Axis Bank products, including Gold Loan workflows, Salary Account, Fraud Control, and Chat Application.",
      "Collaborated with backend engineers, product managers, and designers to implement multiple user stories, ensuring cohesive and high-quality frontend functionality.",
      "Extensive experience with Formik + Yup for form handling and validation.",
      "Contributed to am92/react-design-system migration from MUI 5 to MUI 7.",
      "Hands-on experience with frontend build tools like RSBuild and Parcel.",
    ],
  },
  {
    role: "Software Developer",
    company: "Super Six Sports Gaming",
    location: "Gurgaon, India",
    duration: "June 2022 – Aug 2023",
    details: [
      "Developed React frontend components for internal and user-facing applications, enhancing usability and performance.",
      "Built and optimized registration and content management workflows using React, Material UI, and Ant Design.",
    ],
  },
  {
    role: "Software Developer",
    company: "Zoyride",
    location: "Remote",
    duration: "Feb 2022 – June 2022",
    details: [
      "Developed React/Vue.js frontend components for web applications, ensuring smooth functionality across devices and browsers.",
    ],
  },
];

const EducationExperience = () => {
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
      x: -50,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <Box 
      ref={ref}
      sx={{ 
        backgroundColor: "#121212", 
        color: "#fff", 
        p: { xs: 4, md: 8 },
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
          align="center" 
          sx={{ 
            color: "#90caf9", 
            fontWeight: "bold",
            mb: 6,
            fontSize: { xs: "2rem", md: "3rem" },
          }}
        >
          Education & Experience
        </Typography>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        style={{ width: "100%" }}
      >
      <Grid container spacing={6} alignItems="flex-start">
        {/* Education */}
        <Grid item xs={12} md={6}>
          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            <Typography 
              variant="h4" 
              gutterBottom 
              sx={{ 
                fontWeight: "bold",
                color: "#90caf9",
                mb: 4,
                fontSize: { xs: "1.5rem", md: "2rem" },
              }}
            >
              Education
            </Typography>
          </motion.div>
          {educationData.map((edu, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              transition={{ delay: index * 0.2 }}
              whileHover={{ 
                scale: 1.02,
                transition: { duration: 0.3 }
              }}
            >
              <Card
                sx={{
                  backgroundColor: "#1e1e1e",
                  color: "#fff",
                  mb: 3,
                  p: 3,
                  width: "100%",
                  boxSizing: "border-box",
                  borderRadius: 4,
                  border: "1px solid rgba(144, 202, 249, 0.1)",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    backgroundColor: "#2d2d2d",
                    boxShadow: "0 8px 32px rgba(144, 202, 249, 0.1)",
                    borderColor: "rgba(144, 202, 249, 0.3)",
                  },
                }}
                elevation={0}
              >
                <CardContent sx={{ p: 0 }}>
                  <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 2 }}>
                    <Typography variant="h6" sx={{ fontWeight: "bold", color: "#90caf9" }}>
                      {edu.degree}
                    </Typography>
                    <Chip
                      label="8.6 CGPA"
                      size="small"
                      sx={{
                        backgroundColor: "rgba(144, 202, 249, 0.2)",
                        color: "#90caf9",
                        fontWeight: "bold",
                      }}
                    />
                  </Box>
                  <Typography variant="body1" sx={{ mb: 1, fontWeight: "500" }}>
                    {edu.institute}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {edu.location} • {edu.duration}
                  </Typography>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </Grid>

        {/* Experience */}
        <Grid item xs={12} md={6}>
          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            transition={{ delay: 0.3 }}
          >
            <Typography 
              variant="h4" 
              gutterBottom 
              sx={{ 
                fontWeight: "bold",
                color: "#90caf9",
                mb: 4,
                fontSize: { xs: "1.5rem", md: "2rem" },
              }}
            >
              Experience
            </Typography>
          </motion.div>
          {experienceData.map((exp, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              transition={{ delay: 0.5 + index * 0.2 }}
              whileHover={{ 
                scale: 1.02,
                transition: { duration: 0.3 }
              }}
            >
              <Card
                sx={{
                  backgroundColor: "#1e1e1e",
                  color: "#fff",
                  mb: 3,
                  p: 3,
                  width: "100%",
                  boxSizing: "border-box",
                  borderRadius: 4,
                  border: "1px solid rgba(144, 202, 249, 0.1)",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    backgroundColor: "#2d2d2d",
                    boxShadow: "0 8px 32px rgba(144, 202, 249, 0.1)",
                    borderColor: "rgba(144, 202, 249, 0.3)",
                  },
                }}
                elevation={0}
              >
                <CardContent sx={{ p: 0 }}>
                  <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 2 }}>
                    <Typography variant="h6" sx={{ fontWeight: "bold", color: "#90caf9" }}>
                      {exp.role}
                    </Typography>
                    <Chip
                      label={exp.duration}
                      size="small"
                      sx={{
                        backgroundColor: "rgba(244, 143, 177, 0.2)",
                        color: "#f48fb1",
                        fontWeight: "bold",
                      }}
                    />
                  </Box>
                  <Typography variant="body1" sx={{ mb: 1, fontWeight: "500" }}>
                    {exp.company}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {exp.location}
                  </Typography>
                  <ul style={{ paddingLeft: "1.2rem", margin: 0, listStyleType: "none" }}>
                    {exp.details.map((detail, i) => (
                      <li key={i} style={{ marginBottom: "0.5rem", position: "relative" }}>
                        <Typography variant="body2" sx={{ pl: 2 }}>
                          <span style={{ 
                            position: "absolute", 
                            left: 0, 
                            top: "0.5em", 
                            width: 6, 
                            height: 6, 
                            backgroundColor: "#90caf9", 
                            borderRadius: "50%",
                            transform: "translateY(-50%)"
                          }}></span>
                          {detail}
                        </Typography>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </Grid>
      </Grid>
      </motion.div>
    </Box>
  );
};

export default EducationExperience;
