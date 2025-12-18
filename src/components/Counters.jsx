import React, { useState } from "react";
import usePrevious from "../hooks/UsePrevious";

const Counters = () => {
  const [count, setCount] = useState(0);
  const prevCount = usePrevious(count);

  return (
    <div>
      <h2>Current: {count}</h2>
      <h3>Previous: {prevCount}</h3>

      <button onClick={() => setCount(count + 1)}>+</button>
    </div>
  );
};

export default Counters;
