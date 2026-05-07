
import React, { useState } from "react";

function CounterApp() {
  // State to hold the count value
  const [count, setCount] = useState(0);

  // Functions for buttons
  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(0);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Counter Application</h1>
      <h2>Count: {count}</h2>
      <div>
        <button onClick={increment} style={{ margin: "5px" }}>Increment</button>
        <button onClick={decrement} style={{ margin: "5px" }}>Decrement</button>
        <button onClick={reset} style={{ margin: "5px" }}>Reset</button>
      </div>
    </div>
  );
}

export default CounterApp;







  







