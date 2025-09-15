import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ReviewTracking() {
  const [submissions, setSubmissions] = useState([]);
  const [selected, setSelected] = useState(null);
  const [activeTab, setActiveTab] = useState("pending");
  const [monthFilter, setMonthFilter] = useState("All");
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem("user") || sessionStorage.getItem("user");
    if (!user) {
      navigate("/");
      return;
    }
    const storedSubs = JSON.parse(localStorage.getItem("submissions") || "[]");
    setSubmissions(storedSubs);
  }, [navigate]);

  const closeModal = () => setSelected(null);

  const handleApprove = () => {
    const updated = submissions.map((s) =>
      s.date === selected.date && s.user === selected.user
        ? { ...s, approved: true }
        : s
    );
    setSubmissions(updated);
    localStorage.setItem("submissions", JSON.stringify(updated));
    setSelected(null);
  };

  const pendingSubs = submissions.filter((s) => !s.approved);
  let approvedSubs = submissions.filter((s) => s.approved);

  if (monthFilter !== "All") {
    approvedSubs = approvedSubs.filter((s) => {
      const submissionMonth = new Date(s.date).getMonth(); // 0-11
      return submissionMonth === parseInt(monthFilter);
    });
  }

  const renderTable = (data, isPending) => (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 600 }}>
        <thead>
          <tr style={{ background: "#eee" }}>
            <th style={{ padding: 8 }}>Date</th>
            <th style={{ padding: 8 }}>User</th>
            <th style={{ padding: 8 }}>Location</th>
            <th style={{ padding: 8 }}>Shift</th>
            <th style={{ padding: 8 }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map((s, idx) => (
            <tr key={idx} style={{ borderBottom: "1px solid #ddd" }}>
              <td style={{ padding: 8 }}>{s.date}</td>
              <td style={{ padding: 8 }}>{s.user}</td>
              <td style={{ padding: 8 }}>{s.location}</td>
              <td style={{ padding: 8 }}>{s.shift}</td>
              <td style={{ padding: 8 }}>
                <button
                  onClick={() => setSelected({ ...s, isPending })}
                  style={{
                    padding: "6px 12px",
                    borderRadius: 6,
                    background: "#1976d2",
                    color: "white",
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  View
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <div style={{ padding: 16 }}>
      <h2 style={{ textAlign: "center", marginBottom: 20 }}>
        Review & Tracking
      </h2>

      {/* Tabs */}
      <div
        style={{
          display: "flex",
          marginBottom: 16,
          borderBottom: "2px solid #ddd",
        }}
      >
        <button
          onClick={() => setActiveTab("pending")}
          style={{
            flex: 1,
            padding: "12px",
            border: "none",
            borderBottom: activeTab === "pending" ? "3px solid #1976d2" : "none",
            background: "transparent",
            fontWeight: activeTab === "pending" ? "bold" : "normal",
            cursor: "pointer",
          }}
        >
          Pending ({pendingSubs.length})
        </button>
        <button
          onClick={() => setActiveTab("approved")}
          style={{
            flex: 1,
            padding: "12px",
            border: "none",
            borderBottom: activeTab === "approved" ? "3px solid #1976d2" : "none",
            background: "transparent",
            fontWeight: activeTab === "approved" ? "bold" : "normal",
            cursor: "pointer",
          }}
        >
          Approved ({approvedSubs.length})
        </button>
      </div>

      {/* Pending Tab */}
      {activeTab === "pending" &&
        (pendingSubs.length === 0 ? (
          <p>No pending submissions.</p>
        ) : (
          renderTable(pendingSubs, true)
        ))}

      {/* Approved Tab */}
      {activeTab === "approved" && (
        <>
          {/* Month filter */}
          <div style={{ marginBottom: 12 }}>
            <label>
              Filter by Month:{" "}
              <select
                value={monthFilter}
                onChange={(e) => setMonthFilter(e.target.value)}
                style={{
                  padding: "6px 10px",
                  borderRadius: 6,
                  border: "1px solid #ccc",
                }}
              >
                <option value="All">All</option>
                <option value={0}>January</option>
                <option value={1}>February</option>
                <option value={2}>March</option>
                <option value={3}>April</option>
                <option value={4}>May</option>
                <option value={5}>June</option>
                <option value={6}>July</option>
                <option value={7}>August</option>
                <option value={8}>September</option>
                <option value={9}>October</option>
                <option value={10}>November</option>
                <option value={11}>December</option>
              </select>
            </label>
          </div>

          {approvedSubs.length === 0 ? (
            <p>No approved submissions found for this filter.</p>
          ) : (
            renderTable(approvedSubs, false)
          )}
        </>
      )}

      {/* Modal */}
      {selected && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: "10px",
          }}
        >
          <div
            style={{
              background: "white",
              padding: 16,
              borderRadius: 8,
              width: "95%", // ✅ fit mobile
              maxWidth: 800,
              maxHeight: "85%",
              overflowY: "auto",
            }}
          >
            <h3>Checklist Details</h3>
            <p>
              <b>Date:</b> {selected.date}
            </p>
            <p>
              <b>User:</b> {selected.user}
            </p>
            <p>
              <b>Location:</b> {selected.location}
            </p>
            <p>
              <b>Shift:</b> {selected.shift}
            </p>

            {Object.entries(selected.responses).map(([section, items]) => (
              <div key={section} style={{ marginBottom: 12 }}>
                <h4>{section}</h4>
                <div style={{ overflowX: "auto" }}>
                  <table
                    style={{
                      width: "100%",
                      borderCollapse: "collapse",
                      minWidth: 500,
                    }}
                  >
                    <thead>
                      <tr style={{ background: "#f0f0f0" }}>
                        <th style={{ padding: 6 }}>Item</th>
                        <th style={{ padding: 6 }}>Status</th>
                        <th style={{ padding: 6 }}>Comment</th>
                        <th style={{ padding: 6 }}>Photo</th>
                      </tr>
                    </thead>
                    <tbody>
                      {Object.entries(items || {}).map(([item, data]) => (
                        <tr key={item} style={{ borderBottom: "1px solid #ddd" }}>
                          <td style={{ padding: 6 }}>{item}</td>
                          <td
                            style={{
                              padding: 6,
                              color:
                                data.status === "Deficient" ? "red" : "green",
                            }}
                          >
                            {data.status}
                          </td>
                          <td style={{ padding: 6 }}>{data.comment || "-"}</td>
                          <td style={{ padding: 6 }}>
                            {data.photo ? (
                              <img src={data.photo} alt="proof" width="80" />
                            ) : (
                              "-"
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}

            <div style={{ marginTop: 15, textAlign: "right" }}>
              {selected.isPending && (
                <button
                  onClick={handleApprove}
                  style={{
                    marginRight: 8,
                    padding: "8px 14px",
                    background: "green",
                    color: "white",
                    border: "none",
                    borderRadius: 6,
                    cursor: "pointer",
                  }}
                >
                  Approve
                </button>
              )}
              <button
                onClick={closeModal}
                style={{
                  padding: "8px 14px",
                  background: "gray",
                  color: "white",
                  border: "none",
                  borderRadius: 6,
                  cursor: "pointer",
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
