import React from "react";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GitHubIcon from "@mui/icons-material/GitHub";
import MailIcon from "@mui/icons-material/Mail";

const Contact = () => {
  return (
    <section
      id="contact"
      style={{
        backgroundColor: "#121212", // dark background
        color: "#ffffff", // white text
        padding: "0 1.5rem 1.5rem 1.5rem",
        textAlign: "center",
        marginBottom: "0"
      }}
    >
      <h2 style={{marginTop: 0}}>Contact Me</h2>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "2rem",
          marginTop: "1.5rem",
        }}
      >
        <a
          href="https://www.linkedin.com/in/rithik56"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "#ffffff" }}
        >
          <LinkedInIcon fontSize="large" />
        </a>
        <a
          href="https://github.com/rithik56"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "#ffffff" }}
        >
          <GitHubIcon fontSize="large" />
        </a>
        <a
          href="mailto:rithik19901998@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "#ffffff" }}
        >
          <MailIcon fontSize="large" />
        </a>
      </div>
    </section>
  );
};

export default Contact;
