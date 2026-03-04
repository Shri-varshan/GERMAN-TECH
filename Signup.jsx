import React, { useState } from "react";
import { signup } from "../firebaseAuth";

const Signup = () => {
  console.log("Signup component loaded");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMessage("");
    try {
      const user = await signup(email, password);
      setSuccessMessage(`Signup successful! Welcome ${user.email}`);
      setEmail("");
      setPassword("");
    } catch (err) {
      console.error("Signup error:", err);
      setError(err.message);
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "40px auto", padding: "20px", border: "1px solid #ccc", borderRadius: "8px" }}>
      <h2>Sign Up</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ width: "100%", padding: "8px", marginBottom: "15px", boxSizing: "border-box" }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ width: "100%", padding: "8px", marginBottom: "15px", boxSizing: "border-box" }}
        />
        <button type="submit" style={{ padding: "10px 20px", cursor: "pointer" }}>Sign Up</button>
      </form>

      {error && <p style={{ color: "red", marginTop: "15px" }}>Error: {error}</p>}
      {successMessage && <p style={{ color: "green", marginTop: "15px" }}>{successMessage}</p>}
    </div>
  );
};

export default Signup;
