import React, { useState } from "react";
import "./App.css";

function ContactForm({ formTitle }) {
  const [formData, setFormData] = useState({
    name: "Dhyan Patel",
    email: "pateldhayan041@gmail.com",
    number: "8347030968",
    message: "hello, my name is dhyan and your name ?",
  });

  const [submittedData, setSubmittedData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState(""); 


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  
  const handleSubmit = (e) => {
    e.preventDefault();

    setLoading(true);
    setSuccessMessage(""); 

    setTimeout(() => {
      setSubmittedData(formData);
      setFormData({ name: "", email: "", number: "", message: "" });
      setLoading(false);

     
      setSuccessMessage("✅ Form submitted successfully!");

     
      setTimeout(() => {
        setSuccessMessage("");
      }, 3000);
    }, 1000);
  };

  return (
    <div className="contact-container">
      <h3>{formTitle}</h3>

      <form onSubmit={handleSubmit}>
        <label>Name:</label>
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label>Email:</label>
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <label>Number:</label>
        <input
          type="tel"
          name="number"
          placeholder="Enter your number"
          value={formData.number}
          onChange={handleChange}
          required
        />

        <label>Message:</label>
        <textarea
          name="message"
          placeholder="Write your message..."
          value={formData.message}
          onChange={handleChange}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Loading..." : "Submit"}
        </button>
      </form>

      {loading && <p className="loading-text" style={{
             fontWeight:"bolder"
      }}>⏳ Submitting your form...</p>}

      {successMessage && <p className="success-text" style={{
            fontWeight:"bold", color:"green"
      }}>{successMessage}</p>}

      {submittedData && !loading && (
        <div className="result">
          <h4>Submitted Details:</h4>
          <p><strong>Name:</strong> {submittedData.name}</p>
          <p><strong>Email:</strong> {submittedData.email}</p>
          <p><strong>Number:</strong> {submittedData.number}</p>
          <p><strong>Message:</strong> {submittedData.message}</p>
        </div>
      )}
    </div>
  );
}

export default ContactForm;
