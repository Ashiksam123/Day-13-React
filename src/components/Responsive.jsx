import React from "react";
import useMediaQuery from "../hooks/UseMediaQuery";

const Responsive = () => {
  const isMobile = useMediaQuery("(max-width: 768px)");

  return (
    <div>
      {isMobile ? (
        <h2>📱 Mobile View</h2>
      ) : (
        <h2>💻 Desktop View</h2>
      )}
    </div>
  );
};

export default Responsive;
