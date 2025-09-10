import { useState } from "react";
import "./App.css"

export default function App() {
  const [count, setCount] = useState(0);
  return (
    <div className="box">
      <p className="count">{count}</p>
      <div className="btns">
        <button className="btn" onClick={() => setCount((count) => count + 1)}>Increse</button>
      <button className="btn" onClick={() => setCount((count) => count - 1)}>Decrement</button>
      </div>
    </div>
  );
}
