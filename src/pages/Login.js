import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import bgImage from "../assets/background.png";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("User");
  const [remember, setRemember] = useState(false);
  const navigate = useNavigate();

  // ✅ remove default body margins to allow full background
  useEffect(() => {
    document.body.style.margin = "0";
    document.body.style.padding = "0";
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username || !password) {
      alert("Please enter username & password");
      return;
    }

    const userObj = { username: username.trim(), role };
    sessionStorage.setItem("user", JSON.stringify(userObj));

    if (remember) {
      localStorage.setItem("user", JSON.stringify(userObj));
    }

    if (role === "Supervisor" || role === "Manager") {
      navigate("/review");
    } else {
      navigate("/select-location");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        width: "100%",
        padding: "0 12px", // ✅ little side padding for mobile
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "24px",
          borderRadius: 12,
          boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
          width: "100%",
          maxWidth: 360,
          textAlign: "center",
        }}
      >
        {/* Logo */}
        <img
          src={logo}
          alt="Company Logo"
          style={{
            width: "70%",
            maxWidth: "200px",
            marginBottom: 16,
          }}
        />

        <h2
          style={{
            marginBottom: 20,
            color: "#1976d2",
            fontSize: "1.3rem",
          }}
        >
          Safety Checklist U.S.A.
        </h2>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 12 }}>
            <input
              type="text"
              value={username}
              placeholder="Username"
              onChange={(e) => setUsername(e.target.value)}
              style={{
                width: "100%",
                padding: "12px",
                border: "1px solid #ccc",
                borderRadius: 6,
                fontSize: "0.95rem",
                boxSizing: "border-box", // ✅ ensures padding doesn’t overflow
              }}
            />
          </div>

          <div style={{ marginBottom: 12 }}>
            <input
              type="password"
              value={password}
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
              style={{
                width: "100%",
                padding: "12px",
                border: "1px solid #ccc",
                borderRadius: 6,
                fontSize: "0.95rem",
                boxSizing: "border-box",
              }}
            />
          </div>

          <div style={{ marginBottom: 12, textAlign: "left" }}>
            <label style={{ display: "block", marginBottom: 6 }}>Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              style={{
                width: "100%",
                padding: "12px",
                fontSize: "0.95rem",
                borderRadius: 6,
                border: "1px solid #ccc",
                boxSizing: "border-box",
              }}
            >
              <option value="User">User</option>
              <option value="Supervisor">Supervisor</option>
              <option value="Manager">Manager</option>
            </select>
          </div>

          <div style={{ marginBottom: 12, textAlign: "left", fontSize: "0.9rem" }}>
            <label>
              <input
                type="checkbox"
                checked={remember}
                onChange={() => setRemember(!remember)}
              />{" "}
              Remember me
            </label>
          </div>

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              background: "#1976d2",
              color: "white",
              border: "none",
              borderRadius: 6,
              cursor: "pointer",
              fontWeight: "bold",
              fontSize: "1rem",
            }}
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
