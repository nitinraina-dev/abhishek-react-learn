import React from "react";

function CounterWithoutState() {
  let count = 0; // normal variable, not a state variable

  const handleClick = () => {
    count = count + 1;
    console.log("Count is now:", count);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Counter: {count}</h2>
      <button onClick={handleClick}>Increment</button>
    </div>
  );
}

export default CounterWithoutState;
