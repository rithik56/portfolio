import React from "react";
import ReactDOM from "react-dom/client"; // <-- use /client in React 18
import App from "./App";
import { ThemeProvider, createTheme } from "@mui/material/styles";

// Optional: your dark theme
const darkTheme = createTheme({
  palette: {
    mode: "dark",
  },
});

const container = document.getElementById("root");
const root = ReactDOM.createRoot(container);

root.render(
  <React.StrictMode>
    <ThemeProvider theme={darkTheme}>
      <App />
    </ThemeProvider>
  </React.StrictMode>
);
