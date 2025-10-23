import React, { useState } from "react";

function Counter() {
  // Step 1: Declare state variable
  const [count, setCount] = useState(0);

  // Step 2: Function to handle click
  const handleClick = () => {
    setCount(count + 1);
  };

  // Step 3: Render UI
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Counter: {count}</h2>
      <button onClick={handleClick}>Increment</button>
    </div>
  );
}

export default Counter;
