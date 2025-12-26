import React, { useState } from "react";
import { useDebounce } from "./hooks/useDebounce";

const Debounce = () => {
  const [text, setText] = useState("");

  const debouncedText = useDebounce(text, 500);

  return (
    <div
      style={{
        marginTop: "40px",
        padding: "16px",
        border: "1px solid #ccc",
        borderRadius: "8px",
        maxWidth: "400px",
      }}
    >
      <h2>ЛР6: Хук useDebounce</h2>

      <input
        type="text"
        value={text}
        placeholder="Введіть текст..."
        onChange={(e) => setText(e.target.value)}
        style={{ padding: "8px", width: "100%", boxSizing: "border-box" }}
      />

      <p style={{ marginTop: "16px" }}>
        <strong>Значення:</strong> {text}
      </p>

      <p>
        <strong>Debounced (500 мс):</strong> {debouncedText}
      </p>
    </div>
  );
};

export default Debounce;
