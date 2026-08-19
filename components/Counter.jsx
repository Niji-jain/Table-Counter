import { useState } from "react";
import "./Counter.css";

function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  const increaseByFive = () => {
    setCount(count + 5);
  };

  return (
    <div className="counter-container">
      <h1>React Counter Application</h1>

      <div className="counter-box">
        <h2>Counter: {count}</h2>

        <div className="button-container">
          <button onClick={increment}>Increment</button>

          <button onClick={decrement}>Decrement</button>

          <button onClick={increaseByFive}>
            Increase by 5
          </button>
        </div>
      </div>
    </div>
  );
}

export default Counter;