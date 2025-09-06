import React from "react";
import { Box, Typography, IconButton, Tooltip } from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import Leetcode from "../assets/leetcode.svg"; // Ensure you have a local LeetCode icon

const Header = () => {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 3,
        backgroundColor: "#121212",
      }}
    >
      {/* Name / Tagline */}
      <Box>
        <Typography variant="h5" >
          Rithik Agarwal
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Driven to Learn, Focused on Impact.
        </Typography>
      </Box>

      {/* Social Icons */}
      <Box sx={{ display: "flex", gap: 2 }}>
        <Tooltip title="LinkedIn">
          <IconButton
            component="a"
            href="https://www.linkedin.com/in/rithik56"
            target="_blank"
            rel="noopener noreferrer"
            color="inherit"
          >
            <LinkedInIcon />
          </IconButton>
        </Tooltip>

        <Tooltip title="GitHub">
          <IconButton
            component="a"
            href="https://github.com/rithik56"
            target="_blank"
            rel="noopener noreferrer"
            color="inherit"
          >
            <GitHubIcon />
          </IconButton>
        </Tooltip>

        <Tooltip title="LeetCode">
          <IconButton
            component="a"
            href="https://leetcode.com/u/rithik19901998/"
            target="_blank"
            rel="noopener noreferrer"
            sx={{ padding: 0.5 }}
          >
            <img
              src={Leetcode}
              alt="LeetCode"
              style={{ width: 28, height: 28 }}
            />
          </IconButton>
        </Tooltip>
      </Box>
    </Box>
  );
};

export default Header;
