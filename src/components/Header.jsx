import React from "react";
import { Box, Typography, IconButton, Tooltip } from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import Leetcode from "../assets/leetcode.svg";
import { motion } from "framer-motion";

const Header = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 3,
        backgroundColor: "#121212",
        borderBottom: "1px solid rgba(144, 202, 249, 0.1)",
      }}
    >
      {/* Name / Tagline */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <Typography variant="h5" sx={{ 
          background: "linear-gradient(45deg, #90caf9, #6bb6ff)",
          backgroundClip: "text",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          fontWeight: "bold"
        }}>
          Rithik Agarwal
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          Senior Software Engineer @ Freecharge
        </Typography>
      </motion.div>

      {/* Social Icons */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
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
      </motion.div>
    </Box>
    </motion.div>
  );
};

export default Header;
