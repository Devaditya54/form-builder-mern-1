import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

// Components import kar rahe hain
import FormBuilder from "./components/FormBuilder";
import FillForm from "./components/FillForm";
import Responses from "./components/Responses";
import FormList from "./components/FormList"; // Ye zaroori hai forms dekhne ke liye

function App() {
  return (
    <Router>
      <div className="App">
        {/* Navigation Bar - Thodi styling ke sath taaki assignment achha dikhe */}
        <nav style={styles.nav}>
          <h2 style={{ margin: 0, color: "#4A90E2" }}>FormBuilder Pro</h2>
          <div style={styles.links}>
            <Link to="/" style={styles.link}>Create Form</Link>
            <Link to="/forms" style={styles.link}>All Forms (Fill Here)</Link>
            <Link to="/responses" style={styles.link}>View Responses</Link>
          </div>
        </nav>

        {/* Routes Setup */}
        <div style={styles.container}>
          <Routes>
            {/* 1. Form Banane ka page */}
            <Route path="/" element={<FormBuilder />} />
            
            {/* 2. Saare bane hue forms dekhne ka page */}
            <Route path="/forms" element={<FormList />} />
            
            {/* 3. Specific form bharne ka page (ID ke sath) */}
            <Route path="/fill/:id" element={<FillForm />} />
            
            {/* 4. Admin ke liye saare responses dekhne ka page */}
            <Route path="/responses" element={<Responses />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

// Simple Inline CSS taaki look thoda clean ho jaye
const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    background: "#fff",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
    marginBottom: "20px"
  },
  links: {
    display: "flex",
    gap: "20px"
  },
  link: {
    textDecoration: "none",
    color: "#333",
    fontWeight: "bold",
    fontSize: "16px"
  },
  container: {
    maxWidth: "900px",
    margin: "0 auto",
    padding: "20px"
  }
};

export default App;