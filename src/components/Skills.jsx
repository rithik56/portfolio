// Skills.jsx
import React from "react";
import { Box, Grid, Card, CardContent, Typography } from "@mui/material";
import Express from "../assets/express.svg"; // Import Express.js logo

const skillData = [
  // Primary Frontend Skills
  { name: "React", img: "https://cdn.worldvectorlogo.com/logos/react-2.svg" },
  { name: "Redux", img: "https://cdn.worldvectorlogo.com/logos/redux.svg" },
  { name: "TypeScript", img: "https://cdn.worldvectorlogo.com/logos/typescript.svg" },
  { name: "Material UI", img: "https://cdn.worldvectorlogo.com/logos/material-ui-1.svg" },
  { name: "HTML5", img: "https://cdn.worldvectorlogo.com/logos/html-1.svg" },
  { name: "CSS", img: "https://cdn.worldvectorlogo.com/logos/css-3.svg" },
  { name: "JavaScript", img: "https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png" },

  // Secondary / Supporting Skills
  { name: "Node.js", img: "https://cdn.worldvectorlogo.com/logos/nodejs-icon.svg" },
  { name: "Express.js", img: Express},
  { name: "MongoDB", img: "https://cdn.worldvectorlogo.com/logos/mongodb-icon-1.svg" },
  { name: "C++", img: "https://cdn.worldvectorlogo.com/logos/c.svg" },
  { name: "Git", img: "https://cdn.worldvectorlogo.com/logos/git-icon.svg" },
  { name: "Parcel", img: "https://parceljs.org/avatar.b7247da7.avif" },
  { name: "RSBuild", img: "https://assets.rspack.rs/rsbuild/rsbuild-logo.svg" },
];



const Skills = () => {
  return (
    <Box sx={{ bgcolor: "#121212", py: 6, px: 3 }}>
      <Typography variant="h4" color="white" sx={{ mb: 4, textAlign: "center" }}>
        My Skills
      </Typography>
      <Grid container spacing={3} justifyContent="center">
        {skillData.map((skill, index) => (
            <Card
              key={index}
              sx={{
                bgcolor: "#1E1E1E",
                color: "white",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                py: 3,
                px: 1,
                textAlign: "center",
                height: "100%",
                width: 150,
              }}
              elevation={4}
            >
              <img
                src={skill.img}
                alt={skill.name}
                style={{ width: "50px", height: "50px", marginBottom: "12px" }}
              />
              <CardContent sx={{ padding: "0 !important"  }}>
                <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                  {skill.name}
                </Typography>
              </CardContent>
            </Card>
          // </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Skills;
