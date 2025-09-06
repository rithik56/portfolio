import React from "react";
import { Box, Typography, Avatar } from "@mui/material";

// Replace this with the image URL you want to use for uniqueness
const taglineImageUrl = "/images/profile.jpeg";

const About = () => {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 2,
        padding: 3,
        backgroundColor: "#121212", // dark theme
      }}
    >
      <Avatar
        src={taglineImageUrl}
        alt="Tagline Icon"
        sx={{ width: 60, height: 60 }}
      />
      <Box>
        <Typography variant="body1" color="text.secondary">
          I am a software engineer with 3 years of experience, constantly evolving, building skills, and creating solutions across the frontend and beyond.
        </Typography>
      </Box>
    </Box>
  );
};

export default About;
