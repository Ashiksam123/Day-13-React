import React from "react";
import useLocalStorage from "../hooks/UseLocalStorage";

const Theme = () => {
  const [theme, setTheme] = useLocalStorage("theme", "dark");

  return (
    <div>
      <h2>Current Theme: {theme}</h2>

      <button onClick={() => setTheme("light")}>Light</button>
      <button onClick={() => setTheme("dark")}>Dark</button>
    </div>
  );
};

export default Theme;
