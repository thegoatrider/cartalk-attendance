import { useState } from "react";

const CORRECT_PIN = "9824"; // change this

export default function PinGate({ children }) {
  const [pin, setPin] = useState("");
  const [unlocked, setUnlocked] = useState(false);

  const checkPin = () => {
    if (pin === CORRECT_PIN) {
      setUnlocked(true);
    } else {
      alert("Wrong PIN");
    }
  };

  if (unlocked) return children;

  return (
    <div style={{ padding: 40 }}>
      <h2>CarTalk Attendance</h2>
      <input
        type="password"
        placeholder="Enter PIN"
        value={pin}
        onChange={(e) => setPin(e.target.value)}
      />
      <br /><br />
      <button onClick={checkPin}>Enter</button>
    </div>
  );
}
