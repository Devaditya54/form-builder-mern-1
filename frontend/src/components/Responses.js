import React, { useEffect, useState } from "react";
import axios from "axios";

const Responses = () => {
  const [responses, setResponses] = useState([]);

  useEffect(() => {
    // GET responses: 
     axios.get("https://form-builder-backend-9kbo.onrender.com/api/responses")
      .then((res) => setResponses(res.data))
      .catch((err) => console.log(err));
  }, []);

  // --- Pure JavaScript CSV Download Logic (No Library Needed) ---
  const downloadCSV = () => {
    if (responses.length === 0) return alert("Download ke liye data nahi hai!");

    // 1. Headers taiyar karo
    const headers = ["Response_ID", "Form_ID", "Answers"];
    
    // 2. Rows taiyar karo
    const rows = responses.map(r => [
      r._id,
      r.formId,
      `"${JSON.stringify(r.answers).replace(/"/g, '""')}"` // JSON ko string banake commas handle karna
    ]);

    // 3. CSV content banana
    const csvContent = [
      headers.join(","), 
      ...rows.map(row => row.join(","))
    ].join("\n");

    // 4. Download trigger karna
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "form_responses.csv");
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div style={{ padding: "20px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2>All Form Responses</h2>
        <button onClick={downloadCSV} style={styles.downloadBtn}>
          📥 Download CSV
        </button>
      </div>

      {responses.length === 0 ? (
        <p>No responses found.</p>
      ) : (
        <table border="1" style={styles.table}>
          <thead>
            <tr style={{ background: "#f4f4f4" }}>
              <th style={styles.th}>Form ID</th>
              <th style={styles.th}>Answers</th>
            </tr>
          </thead>
          <tbody>
            {responses.map((r, i) => (
              <tr key={i}>
                <td style={styles.td}>{r.formId}</td>
                <td style={styles.td}>
                  <pre>{JSON.stringify(r.answers, null, 2)}</pre>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

const styles = {
  table: { width: "100%", borderCollapse: "collapse", marginTop: "20px" },
  th: { padding: "10px", textAlign: "left" },
  td: { padding: "10px", borderBottom: "1px solid #ddd" },
  downloadBtn: {
    padding: "10px 15px",
    background: "#28a745",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontWeight: "bold"
  }
};

export default Responses;