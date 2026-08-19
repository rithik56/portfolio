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

const achievementsData = [
  {
    title: "Semi-Finalist, Eureka! 2019",
    org: "E-Cell, IIT Bombay",
  },
  {
    title: "Most Valuable Player (MVP) Award",
    org: "SSSG, 2023",
  },
  {
    title: "Spirit of Freecharge",
    org: "March, 2026",
  },
];

const experienceData = [
  {
    role: "Senior Software Engineer",
    company: "Freecharge",
    location: "Remote",
    duration: "Sept 2023 – Present",
    details: [
      "Owned end-to-end feature delivery across Salary and Staff Accounts, Gold Loan, Safety Centre, and Chatbot verticals from inception to production.",
      "Drove core design system migration from MUI 5 to MUI 7 for React 19 adoption; built a custom codemod tool to automate breaking changes, cutting manual overhead by 30%.",
      "Migrated 3 core Axis Bank projects from Parcel to a Rust-based Rspack architecture, reducing build times by 70% and boosting Lighthouse scores from 70 to 90.",
      "Enforced strict TypeScript interfaces and data contracts across APIs and state models, shifting integration errors from runtime to compile-time and accelerating developer onboarding.",
      "Hardened application security by automating build-time SRI/SHA hash generation in CI/CD, eliminating unsafe-inline/unsafe-eval from the CSP to close XSS gaps.",
      "Introduced automated testing via RTL and Cypress, reducing QA-reported bugs by 30%.",
      "Mentored 2 junior engineers through code reviews and design tradeoff discussions, enabling them to independently own feature verticals.",
      "Designed and built a Payment Gateway System in Golang, handling 1M+ daily transactions.",
      "Built idempotent handlers and automated reconciliation jobs to ensure transaction consistency and catch/correct payment mismatches automatically.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Super Six Sports Gaming",
    location: "Gurgaon, India",
    duration: "July 2022 – Aug 2023",
    details: [
      "Built an internal admin panel for the VUSport Application using React, Redux, and Ant Design, enabling the content team to upload videos, stories, and thumbnails, update live match status, and publish model-predicted fantasy teams.",
      "Built the Registration Portal for the Ultimate Sports Quiz 2023 using React and Material UI, enabling participants from across India to easily register and driving widespread engagement.",
      "Developed a Template Generation Platform using React and Material UI, allowing content teams to quickly produce templates and improving efficiency.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Zoyride",
    location: "Remote",
    duration: "Feb 2022 – June 2022",
    details: [
      "Developed full-stack features for the Fanverse Web3 application, integrating MetaMask crypto wallet login and building user-friendly, responsive interfaces using React.",
      "Optimized application performance and maintainability by translating complex design specs into polished, reusable UI components and seamlessly integrating backend APIs using React best practices.",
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
          Experience & Education
        </Typography>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        style={{ width: "100%" }}
      >
      <Grid container spacing={6} alignItems="flex-start">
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
      </Grid>

      {/* Achievements */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        style={{ width: "100%", marginTop: "3rem" }}
      >
        <Typography 
          variant="h4" 
          align="center"
          gutterBottom 
          sx={{ 
            fontWeight: "bold",
            color: "#90caf9",
            mb: 4,
            fontSize: { xs: "1.5rem", md: "2rem" },
          }}
        >
          Achievements
        </Typography>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(3, 1fr)",
            },
            gap: 3,
            maxWidth: "1100px",
            margin: "0 auto",
          }}
        >
          {achievementsData.map((ach, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 1 + index * 0.15 }}
              whileHover={{ 
                scale: 1.03,
                transition: { duration: 0.3 }
              }}
            >
              <Card
                sx={{
                  backgroundColor: "#1e1e1e",
                  color: "#fff",
                  p: 3,
                  height: "100%",
                  boxSizing: "border-box",
                  borderRadius: 4,
                  border: "1px solid rgba(144, 202, 249, 0.1)",
                  textAlign: "center",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    backgroundColor: "#2d2d2d",
                    boxShadow: "0 8px 32px rgba(144, 202, 249, 0.1)",
                    borderColor: "rgba(144, 202, 249, 0.3)",
                  },
                }}
                elevation={0}
              >
                <Typography 
                  variant="h6" 
                  sx={{ 
                    fontWeight: "bold", 
                    color: "#90caf9",
                    mb: 1,
                    fontSize: { xs: "1rem", md: "1.15rem" },
                  }}
                >
                  {ach.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {ach.org}
                </Typography>
              </Card>
            </motion.div>
          ))}
        </Box>
      </motion.div>
      </motion.div>
    </Box>
  );
};

export default EducationExperience;