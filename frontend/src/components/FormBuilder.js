import React, { useState } from "react";
import axios from "axios";

const FormBuilder = () => {
  const [title, setTitle] = useState("");
  const [fields, setFields] = useState([]);
  const [description, setDescription] = useState([])

  const addField = (type) => {
    setFields([...fields, { label: "", type, options: [], required: false }]);
  };

  const handleOptionChange = (fieldIndex, optionIndex, value) => {
    const newFields = [...fields];
    newFields[fieldIndex].options[optionIndex] = value;
    setFields(newFields);
  };

  const addOption = (fieldIndex) => {
    const newFields = [...fields];
    newFields[fieldIndex].options.push("");
    setFields(newFields);
  };

  const saveForm = async () => {
    try {
    
      await axios.post("http://localhost:5001/api/forms", { title, fields });
      alert("Form Created Successfully!");
    } catch (err) {
      alert("Error saving form");
    }
  };

  return (
    <div style={{ maxWidth: "600px", margin: "auto" }}>
      <h2>Dynamic Form Builder</h2>
      <input 
        placeholder="Form Title" 
        style={{ width: "100%", padding: "10px", marginBottom: "20px" }}
        onChange={(e) => setTitle(e.target.value)} 
      />

      {fields.map((field, i) => (
        <div key={i} style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "10px" }}>
          <input 
            placeholder="Field Label (e.g. Choose City)" 
            onChange={(e) => {
              const newFields = [...fields];
              newFields[i].label = e.target.value;
              setFields(newFields);
            }} 
          />
          <span> Type: {field.type}</span>

          {/* Agar Dropdown ya Radio hai toh options dikhao */}
          {(field.type === "dropdown" || field.type === "radio") && (
            <div style={{ marginTop: "10px" }}>
              {field.options.map((opt, optIdx) => (
                <input 
                  key={optIdx} 
                  placeholder={`Option ${optIdx + 1}`}
                  onChange={(e) => handleOptionChange(i, optIdx, e.target.value)}
                />
              ))}
              <button onClick={() => addOption(i)}>+ Add Option</button>
            </div>
          )}
        </div>
      ))}

      <div style={{ marginTop: "20px" }}>
        <button onClick={() => addField("text")}>+ Text</button>
        <button onClick={() => addField("dropdown")}>+ Dropdown</button>
        <button onClick={() => addField("radio")}>+ Radio</button>
      </div>
      
      <button 
        onClick={saveForm} 
        style={{ marginTop: "30px", background: "blue", color: "white", padding: "10px 20px", width: "100%" }}
      >
        Save & Publish Form
      </button>
    </div>
  );
};

export default FormBuilder;