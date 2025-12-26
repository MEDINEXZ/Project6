import React, { useState, useEffect } from "react";

const LocalStorageCounter = () => {
  const STORAGE_KEY = "lab6-counter";

  const [count, setCount] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved !== null ? Number(saved) : 0;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, String(count));
  }, [count]);

  return (
    <div
      style={{
        marginTop: "40px",
        padding: "16px",
        border: "1px solid #ccc",
        borderRadius: "8px",
        maxWidth: "400px",
        textAlign: "center",
      }}
    >
      <h2>Лічильник зі збереженням у localStorage</h2>
      <p style={{ fontSize: "24px", margin: "16px 0" }}>
        Поточне значення: <strong>{count}</strong>
      </p>

      <div style={{ display: "flex", justifyContent: "center", gap: "8px" }}>
        <button onClick={() => setCount((c) => c - 1)}>-1</button>
        <button onClick={() => setCount((c) => c + 1)}>+1</button>
        <button onClick={() => setCount(0)}>Скинути</button>
      </div>
    </div>
  );
};

export default LocalStorageCounter;
