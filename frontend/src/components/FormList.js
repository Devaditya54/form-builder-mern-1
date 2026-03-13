import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const FormList = () => {
  const [forms, setForms] = useState([]);

  const fetchForms = () => {
    axios.get("https://form-builder-backend-9kbo.onrender.com/api/forms")
      .then(res => setForms(res.data))
      .catch(err => console.log(err));
  };

  useEffect(() => {
    fetchForms();
  }, []);

  // Option 1: Ek single form delete karna
  const deleteForm = async (id) => {
    if (window.confirm("Kya aap ye form delete karna chahte hain?")) {
      try {
        await axios.delete(`https://form-builder-backend-9kbo.onrender.com/api/forms/${id}`);
        fetchForms(); // List refresh karne ke liye
      } catch (err) {
        alert("Delete fail ho gaya");
      }
    }
  };

  // Option 2: Saare forms delete karna
  const deleteAllForms = async () => {
    if (window.confirm("⚠️ WARNING: Kya aap SARE forms delete karna chahte hain?")) {
      try {
        await axios.delete("https://form-builder-backend-9kbo.onrender.com/api/forms/delete/all");
        setForms([]); // List khali kar do
      } catch (err) {
        alert("Delete all fail ho gaya");
      }
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
        <h2>Available Forms</h2>
        {forms.length > 0 && (
          <button onClick={deleteAllForms} style={styles.deleteAllBtn}>
            🗑️ Delete All Forms
          </button>
        )}
      </div>

      {forms.length === 0 ? (
        <p>No forms available. <Link to="/">Create one now!</Link></p>
      ) : (
        <div style={styles.grid}>
          {forms.map(form => (
            <div key={form._id} style={styles.card}>
              <h3 style={{ margin: "0 0 10px 0" }}>{form.title}</h3>
              <p style={{ fontSize: "12px", color: "#666" }}>ID: {form._id}</p>
              
              <div style={styles.btnGroup}>
                <Link to={`/fill/${form._id}`} style={styles.fillBtn}>Fill Form</Link>
                <button onClick={() => deleteForm(form._id)} style={styles.delBtn}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "20px" },
  card: { padding: "15px", border: "1px solid #ddd", borderRadius: "8px", background: "#fff", boxShadow: "0 2px 5px rgba(0,0,0,0.05)" },
  btnGroup: { display: "flex", justifyContent: "space-between", marginTop: "15px" },
  fillBtn: { textDecoration: "none", color: "#4A90E2", fontWeight: "bold" },
  delBtn: { background: "none", border: "none", color: "#ff4d4d", cursor: "pointer", fontWeight: "bold" },
  deleteAllBtn: { background: "#ff4d4d", color: "white", border: "none", padding: "10px 15px", borderRadius: "5px", cursor: "pointer", fontWeight: "bold" }
};

export default FormList;