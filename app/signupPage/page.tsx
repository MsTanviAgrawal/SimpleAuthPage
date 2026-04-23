'use client';
import Link from "next/link";
import { useState } from "react";

export default function SignupPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setMessage("");

    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (data.success) {
        setMessage("Signup successful 🎉");

        // Reset form
        setForm({
          name: "",
          email: "",
          password: "",
        });
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto", backgroundColor: "lightskyblue", padding: "20px", borderRadius: "5px", textAlign: "center", color: "#333" }}>
      <h2 style={{ marginBottom: "20px", fontSize: "2rem", fontWeight: "bold" }} >Signup</h2>

      <form onSubmit={handleSubmit}>
        {/* Name */}
        <div style={{ marginBottom: "20px" }}>
          <input
            type="text"
            name="name"
            placeholder="Enter name"
            value={form.name}
            onChange={handleChange}
            required
            style={{ width: "100%", padding: "10px", border: "1px solid black", borderRadius: "4px" }}
          />
        </div>

        {/* Email */}
        <div style={{ marginBottom: "20px" }}>
          <input
            type="email"
            name="email"
            placeholder="Enter email"
            value={form.email}
            onChange={handleChange}
            required
            style={{ width: "100%", padding: "10px", border: "1px solid black", borderRadius: "4px" }}
          />
        </div>

        {/* Password */}
        <div style={{ marginBottom: "20px" }}>
          <input
            type="password"
            name="password"
            placeholder="Enter password"
            value={form.password}
            onChange={handleChange}
            required
            style={{ width: "100%", padding: "10px", border: "1px solid black", borderRadius: "4px" }}
          />
        </div>

        {/* Button */}
        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            padding: "10px",
            backgroundColor: "black",
            color: "white",
            cursor: "pointer",
            marginBottom: "20px",
            borderRadius: "4px"
          }}
        >
          {loading ? "Signing up..." : "Signup"}
        </button>
        
        <p>
          Already have an account? 
         
          <Link href="/loginPage" 
          style={{ color: "blue", textDecoration: "underline", marginLeft: "5px" }}>
            Login here
          </Link>
        </p>
      </form>

      {/* Success Message */}
      {message && (
        <p style={{ color: "green", marginTop: "10px" }}>{message}</p>
      )}

      {error && (
        <p style={{ color: "red", marginTop: "10px" }}>{error}</p>
      )}
    </div>
  );
}
