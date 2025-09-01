import { useState } from "react";

function App() {
  const notes = [500, 200, 100, 50, 20, 10, 5];
  const [amount, setAmount] = useState("");
  const [result, setResult] = useState([]);

  const calculate = () => {
    let value = parseInt(amount);
    if (isNaN(value) || value <= 0) {
      setResult(["Please enter a valid amount"]);
      return;
    }

    let temp = [];
    for (let note of notes) {
      const count = Math.floor(value / note);
      if (count > 0) {
        temp.push(`${count} x ${note}`);
        value -= count * note;
      }
    }
    setResult(temp);
  };

  return (
    <div style={{ fontFamily: "Arial", padding: "20px" }}>
      <h1>ATM Machine</h1>

      <input
        type="number"
        value={amount}
        placeholder="Enter amount"
        onChange={(e) => setAmount(e.target.value)}
        style={{ padding: "8px", marginRight: "10px" }}
      />

      <button onClick={calculate} style={{ padding: "8px 12px" }}>
        Withdraw
      </button>

      <div style={{ marginTop: "20px" }}>
        <h2>Result:</h2>
        <ul>
          {result.map((line, i) => (
            <li key={i}>{line}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
