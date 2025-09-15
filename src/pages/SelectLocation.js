import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const locations = [
  "Plant A - Line 1",
  "Plant A - Line 2",
  "Plant B - Paint Shop",
  "Warehouse",
  "Maintenance Bay",
];

export default function SelectLocation() {
  const [selected, setSelected] = useState(locations[0]);
  const navigate = useNavigate();

  const handleContinue = () => {
    // send chosen location as navigation state
    navigate("/checklist", { state: { location: selected } });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f6f8fa",
        padding: "16px", // ✅ keeps spacing on small screens
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 400, // ✅ responsive card size
          padding: 20,
          background: "white",
          borderRadius: 10,
          boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
        }}
      >
        <h3
          style={{
            marginBottom: 16,
            textAlign: "center",
            color: "#1976d2",
            fontSize: "1.2rem",
          }}
        >
          Select Location / Department
        </h3>

        <div style={{ marginBottom: 20 }}>
          <select
            value={selected}
            onChange={(e) => setSelected(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: 6,
              border: "1px solid #ccc",
              fontSize: "1rem",
              boxSizing: "border-box",
            }}
          >
            {locations.map((loc) => (
              <option value={loc} key={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>

        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <button
            onClick={handleContinue}
            style={{
              padding: "12px 20px",
              background: "#1976d2",
              color: "white",
              border: "none",
              borderRadius: 6,
              cursor: "pointer",
              fontSize: "1rem",
              fontWeight: "bold",
              width: "100%", // ✅ full-width button on mobile
            }}
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}
