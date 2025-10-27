"use client";
import { useState } from "react";

export default function Counter({ initialCount = 0, initialStep = 1 }) {
  const [count, setCount] = useState(initialCount);
  const [step, setStep] = useState(initialStep);

  const increment = () => setCount((c) => c + step);
  const decrement = () => setCount((c) => Math.max(0, c - step));
  const reset = () => setCount(0);
  const handleStepChange = (e) => setStep(Number(e.target.value) || 1);

  return (
    <div style={styles.container}>
      <div
        aria-live="polite"
        style={styles.countDisplay}
        aria-atomic="true"
      >
        Count: {count}
      </div>

      <div style={styles.buttons}>
        <button onClick={increment}>+{step}</button>
        <button onClick={decrement} disabled={count - step < 0}>
          -{step}
        </button>
        <button onClick={reset}>Reset</button>
      </div>

      <div style={styles.stepInput}>
        <label htmlFor="step">Step:</label>
        <input
          id="step"
          type="number"
          value={step}
          onChange={handleStepChange}
          min="1"
          aria-label="Step amount"
        />
      </div>
    </div>
  );
}

const styles = {
  container: {
    border: "1px solid #ccc",
    borderRadius: "12px",
    padding: "1rem",
    width: "220px",
    margin: "1rem auto",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
  },
  countDisplay: {
    fontSize: "1.5rem",
    marginBottom: "1rem",
  },
  buttons: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "1rem",
  },
  stepInput: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "0.5rem",
  },
};