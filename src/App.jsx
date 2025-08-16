import { useState } from "react";

function App() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  const handleClear = () => {
    setInput("");
  };

  const handleCalculate = () => {
    try {
      // eslint-disable-next-line no-eval
      setInput(eval(input).toString());
    } catch (error) {
      setInput("Error");
    }
  };

  const buttons = [
    "7", "8", "9", "/",
    "4", "5", "6", "*",
    "1", "2", "3", "-",
    "0", ".", "=", "+"
  ];

  return (
    <div style={{
      display: "flex", flexDirection: "column", alignItems: "center",
      justifyContent: "center", height: "100vh", fontFamily: "sans-serif"
    }}>
      <h1>🧮 Calculator</h1>
      <input
        type="text"
        value={input}
        readOnly
        style={{
          width: "200px", height: "40px", textAlign: "right",
          fontSize: "1.5rem", marginBottom: "10px", padding: "5px"
        }}
      />
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 50px)",
        gap: "5px"
      }}>
        {buttons.map((btn) => (
          <button
            key={btn}
            onClick={() => btn === "=" ? handleCalculate() : handleClick(btn)}
            style={{
              height: "50px", fontSize: "1.2rem", cursor: "pointer"
            }}
          >
            {btn}
          </button>
        ))}
        <button
          onClick={handleClear}
          style={{
            gridColumn: "span 4", height: "50px",
            fontSize: "1.2rem", cursor: "pointer", backgroundColor: "red", color: "white"
          }}
        >
          Clear
        </button>
      </div>
    </div>
  );
}

export default App;
