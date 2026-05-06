import React, { useState } from "react";

function NameInput() {
  const [name, setName] = useState("");

  const handleChange = (event) => {
    setName(event.target.value);
  };

  return (
    <div style={{ fontFamily: "Arial, sans-serif", margin: "40px" }}>
      <h2>Enter your name:</h2>
      <input
        type="text"
        value={name}
        onChange={handleChange}
        placeholder="Type your name here..."
        style={{ padding: "8px", fontSize: "16px" }}
      />
      <div style={{ marginTop: "20px", fontSize: "18px", fontWeight: "bold" }}>
        {name}
      </div>
    </div>
  );
}


export default NameInput;

