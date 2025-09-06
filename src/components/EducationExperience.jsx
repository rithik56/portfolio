import React from "react";
import { Grid, Card, CardContent, Typography, Box } from "@mui/material";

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
  return (
    <Box sx={{ backgroundColor: "#121212", color: "#fff", p: 4 }}>
      <Grid container spacing={4} alignItems="flex-start">
        {/* Education */}
        <Grid item xs={12} md={6}>
          <Typography variant="h5" gutterBottom sx={{ fontWeight: "bold" }}>
            Education
          </Typography>
          {educationData.map((edu, index) => (
            <Card
              key={index}
              sx={{
                backgroundColor: "#1e1e1e",
                color: "#fff",
                mb: 2,
                p: 2,
                width: "100%",
                boxSizing: "border-box",
              }}
            >
              <CardContent>
                <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
                  {edu.degree} - 8.6 CGPA
                </Typography>
                <Typography variant="body2">{edu.institute}</Typography>
                <Typography variant="body2">
                  {edu.location} | {edu.duration}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Grid>

        {/* Experience */}
        <Grid item xs={12} md={6}>
          <Typography variant="h5" gutterBottom sx={{ fontWeight: "bold" }}>
            Experience
          </Typography>
          {experienceData.map((exp, index) => (
            <Card
              key={index}
              sx={{
                backgroundColor: "#1e1e1e",
                color: "#fff",
                mb: 2,
                p: 2,
                width: "100%",
                boxSizing: "border-box",
              }}
            >
              <CardContent sx={{p: '0 !important' }}>
                <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
                  {exp.role} @ {exp.company}
                </Typography>
                <Typography variant="body2">
                  {exp.location} | {exp.duration}
                </Typography>
                <ul style={{ paddingLeft: "1.2rem", marginTop: "0.5rem", marginBottom: '0 !important' }}>
                  {exp.details.map((detail, i) => (
                    <li key={i} style={{ marginBottom: i === exp.details.length - 1 ? "0" : "0.5rem" }}>
                      <Typography variant="body2">{detail}</Typography>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </Grid>
      </Grid>
    </Box>
  );
};

export default EducationExperience;
