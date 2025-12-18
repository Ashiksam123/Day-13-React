import React from "react";
import useToggle from "../hooks/UseToggle";

const ToggleExample = () => {
  const [isOpen, toggle] = useToggle();

  return (
    <div>
      <h2>Status: {isOpen ? "Open" : "Closed"}</h2>
      <button onClick={toggle}>
        Toggle
      </button>
    </div>
  );
};

export default ToggleExample;
