import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const FillForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Form ki details fetch karo database se
    axios.get("https://form-builder-backend-9kbo.onrender.com/api/forms")
      .then((res) => {
        const foundForm = res.data.find((f) => f._id === id);
        setForm(foundForm);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching form:", err);
        setLoading(false);
      });
  }, [id]);

  const handleChange = (label, value) => {
    setAnswers({ ...answers, [label]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const responseData = {
        formId: id,
        answers: answers,
      };
      
      await axios.post("https://form-builder-backend-9kbo.onrender.com/api/responses", responseData);
      alert("✅ Response Submitted Successfully!");
      navigate("/responses"); // Submit hote hi response page pe bhej dega
    } catch (err) {
      console.error("Submission Error:", err);
      alert("❌ Failed to submit response.");
    }
  };

  if (loading) return <h3>Loading Form...</h3>;
  if (!form) return <h3>Form not found!</h3>;

  return (
    <div style={styles.card}>
      <h1 style={styles.title}>{form.title}</h1>
      <p style={styles.desc}>{form.description}</p>
      <hr />
      
      <form onSubmit={handleSubmit}>
        {form.fields.map((field, index) => (
          <div key={index} style={styles.fieldGroup}>
            <label style={styles.label}>{field.label} {field.required && "*"}</label>
            
            {/* 1. Text Field */}
            {field.type === "text" && (
              <input
                type="text"
                required={field.required}
                style={styles.input}
                onChange={(e) => handleChange(field.label, e.target.value)}
              />
            )}

            {/* 2. Dropdown (Requirement check) */}
            {field.type === "dropdown" && (
              <select 
                style={styles.input} 
                required={field.required}
                onChange={(e) => handleChange(field.label, e.target.value)}
              >
                <option value="">Select an option</option>
                {field.options.map((opt, i) => (
                  <option key={i} value={opt}>{opt}</option>
                ))}
              </select>
            )}

            {/* 3. Radio Buttons */}
            {field.type === "radio" && (
              <div style={{ marginTop: "5px" }}>
                {field.options.map((opt, i) => (
                  <label key={i} style={{ marginRight: "15px", display: "block" }}>
                    <input
                      type="radio"
                      name={field.label}
                      value={opt}
                      required={field.required}
                      onChange={(e) => handleChange(field.label, e.target.value)}
                    /> {opt}
                  </label>
                ))}
              </div>
            )}
          </div>
        ))}

        <button type="submit" style={styles.submitBtn}>Submit Response</button>
      </form>
    </div>
  );
};

// Simple Styles for better look
const styles = {
  card: {
    maxWidth: "600px",
    margin: "30px auto",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
    background: "#fff"
  },
  title: { color: "#333", marginBottom: "10px" },
  desc: { color: "#666", marginBottom: "20px" },
  fieldGroup: { marginBottom: "20px", textAlign: "left" },
  label: { display: "block", fontWeight: "bold", marginBottom: "8px" },
  input: {
    width: "100%",
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    boxSizing: "border-box"
  },
  submitBtn: {
    width: "100%",
    padding: "12px",
    background: "#28a745",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "bold"
  }
};

export default FillForm;