// File: src/pages/Checklist.js
import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const checklistData = [
  {
    title: "Walk Around Your Workstation / Area Check",
    items: [
      "Barricades/Signs in Place",
      "Floors (Slip/Trip Hazards)",
      "Working Platform & Line Wheel Condition",
      "Housekeeping – No Clutter",
      "Exits & Exit Routes Clear",
    ],
  },
  {
    title: "PPE & Equipment you work with Check",
    items: [
      "Controls Labeled",
      "Hydraulic Function Test",
      "E-Stop Function Test",
      "Interlock Test",
      "Robot Area Guards in Place",
      "Grinders Guards & Disk in Good Condition",
      "Electrical Hazards",
      "Hand Tools - Condition",
      "Employees Wearing PPE",
    ],
  },
  {
    title: "Environmental & Dust Conditions Check",
    items: [
      "Pedestal Fans – Good Condition",
      "Fire Cabinets Free of Cardboard",
      "Chemical Labeled",
      "Fire Hazards – Around Area (none present)",
    ],
  },
  {
    title: "JSA & Emergency Response Check",
    items: [
      "Alarms - Working",
      "First Aid Kit",
      "Safety Data Sheets (SDS)",
      "Eye Wash Stations",
      "JSA | Procedure Available",
    ],
  },
  {
    title: "Production & Quality Daily Points to Talk",
    items: [
      "Pipe traceability – Barcode and Pipe number",
      "Visual Inspection – Dents, oil, Scratches etc",
      "Dimension of the pipes needs to verify & SAP entry of every pipe",
      "Marking and Stenciling with proper pipe traceability & Verification",
      "HSE Toolbox Talk Done",
    ],
  },
];

export default function Checklist() {
  const [expanded, setExpanded] = useState({});
  const [responses, setResponses] = useState({});
  const [shift, setShift] = useState("Day");
  const [finalComment, setFinalComment] = useState("");
  const navigate = useNavigate();
  const locationState = useLocation();
  const selectedLocation = locationState.state?.location || "";

  useEffect(() => {
    const user = localStorage.getItem("user") || sessionStorage.getItem("user");
    if (!user) {
      navigate("/"); 
    }
  }, [navigate]);

  const toggleSection = (title) => {
    setExpanded((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  const handleChange = (section, item, field, value) => {
    setResponses((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [item]: {
          ...prev[section]?.[item],
          [field]: value,
        },
      },
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    for (const [sectionTitle, items] of Object.entries(responses)) {
      for (const [itemKey, entry] of Object.entries(items || {})) {
        if (entry?.status === "Deficient" && (!entry.comment || entry.comment.trim() === "")) {
          alert(`Please add a comment for "${itemKey}" in section "${sectionTitle}"`);
          return;
        }
      }
    }

    const storedUser = JSON.parse(
      localStorage.getItem("user") || sessionStorage.getItem("user") || "null"
    );
    const submissions = JSON.parse(localStorage.getItem("submissions") || "[]");

    submissions.push({
      date: new Date().toLocaleString(),
      user: storedUser?.username || "unknown",
      location: selectedLocation,
      shift,
      responses,
      finalComment,
      approved: false,
    });

    localStorage.setItem("submissions", JSON.stringify(submissions));
    alert("Checklist submitted!");
    navigate("/home");
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    sessionStorage.removeItem("user");
    navigate("/");
  };

  const currentDate = new Date().toLocaleDateString("en-US");

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        padding: 16,
        fontFamily: "Arial, sans-serif",
        fontSize: "0.9rem",
        maxWidth: 1000,
        margin: "0 auto",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 20,
          flexWrap: "wrap",
        }}
      >
        <h2 style={{ margin: 0, flex: 1, textAlign: "center" }}>
          Daily Safety Checklist
        </h2>
        <button
          onClick={handleLogout}
          type="button"
          style={{
            padding: "8px 16px",
            background: "#f97777",
            color: "white",
            border: "none",
            borderRadius: 6,
            cursor: "pointer",
            fontWeight: "bold",
            marginTop: 10,
          }}
        >
          Logout
        </button>
      </div>

      <p><b>Date:</b> {currentDate}</p>
      <p><b>Location:</b> {selectedLocation}</p>

      <div style={{ marginBottom: 12 }}>
        <label style={{ marginRight: 8 }}>Shift:</label>
        <select value={shift} onChange={(e) => setShift(e.target.value)}>
          <option>Day</option>
          <option>Evening</option>
          <option>Night</option>
        </select>
      </div>

      {/* Checklist sections */}
      {checklistData.map((section) => (
        <div
          key={section.title}
          style={{
            margin: "15px 0",
            border: "1px solid #ddd",
            borderRadius: 8,
            overflow: "hidden",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
          }}
        >
          <div
            style={{
              padding: 12,
              background: "#1976d2",
              color: "white",
              cursor: "pointer",
              fontWeight: "bold",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
            onClick={() => toggleSection(section.title)}
          >
            {section.title}
            <span>{expanded[section.title] ? "▲" : "▼"}</span>
          </div>

          {expanded[section.title] && (
            <div style={{ padding: 10, background: "#fafafa" }}>
              <div style={{ overflowX: "auto" }}>
                <table
                  style={{
                    width: "100%",
                    borderCollapse: "collapse",
                    minWidth: 600, // ✅ force scroll on small screens
                  }}
                >
                  <thead>
                    <tr style={{ background: "#eee" }}>
                      <th style={{ textAlign: "left", padding: 8 }}>
                        Check Point
                      </th>
                      <th style={{ textAlign: "center", padding: 8 }}>
                        Acceptable
                      </th>
                      <th style={{ textAlign: "center", padding: 8 }}>
                        Deficient
                      </th>
                      <th style={{ textAlign: "left", padding: 8 }}>
                        Comments
                      </th>
                      <th style={{ textAlign: "left", padding: 8 }}>
                        Photo
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {section.items.map((item) => (
                      <tr key={item} style={{ borderBottom: "1px solid #ddd" }}>
                        <td style={{ padding: 8, width: "30%" }}>{item}</td>
                        <td style={{ textAlign: "center" }}>
                          <input
                            type="radio"
                            name={`${section.title}-${item}`}
                            value="Acceptable"
                            onChange={(e) =>
                              handleChange(section.title, item, "status", e.target.value)
                            }
                          />
                        </td>
                        <td style={{ textAlign: "center" }}>
                          <input
                            type="radio"
                            name={`${section.title}-${item}`}
                            value="Deficient"
                            onChange={(e) =>
                              handleChange(section.title, item, "status", e.target.value)
                            }
                          />
                        </td>
                        <td style={{ padding: 8 }}>
                          <input
                            type="text"
                            placeholder="Enter comment"
                            style={{
                              width: "100%",
                              padding: 6,
                              fontSize: "0.85rem",
                              boxSizing: "border-box",
                            }}
                            onChange={(e) =>
                              handleChange(section.title, item, "comment", e.target.value)
                            }
                          />
                        </td>
                        <td style={{ padding: 8 }}>
                          <input
                            type="file"
                            accept="image/*"
                            capture="environment"
                            style={{ fontSize: "0.8rem" }}
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                const reader = new FileReader();
                                reader.onloadend = () => {
                                  handleChange(section.title, item, "photo", reader.result);
                                };
                                reader.readAsDataURL(file);
                              }
                            }}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      ))}

      {/* Final comment */}
      <div style={{ marginTop: 12 }}>
        <label>Final Priority Comment (optional)</label>
        <textarea
          rows={3}
          style={{
            width: "100%",
            padding: 8,
            marginTop: 6,
            boxSizing: "border-box",
          }}
          onChange={(e) => setFinalComment(e.target.value)}
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        style={{
          marginTop: 20,
          padding: "12px 20px",
          background: "#1976d2",
          color: "white",
          border: "none",
          borderRadius: 6,
          cursor: "pointer",
          width: "100%", // ✅ full-width on mobile
          fontSize: "1rem",
          fontWeight: "bold",
        }}
      >
        Submit Checklist
      </button>
    </form>
  );
}
