'use client';
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // Handle input change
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
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (data.success) {
        setMessage("Login successful");

        localStorage.setItem("token", data.token);
        
        // Navigation logic: Redirect to the home folder route
        setTimeout(() => {
          router.push("/home");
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
    <div style={{ maxWidth: "400px", margin: "50px auto", justifyContent: "center", backgroundColor: "lightskyblue", padding: "20px", borderRadius: "5px", textAlign: "center", color: "#333" }}>
      <h2 style={{ marginBottom: "20px", fontSize: "2rem", fontWeight: "bold" }} >Login</h2>

      <form onSubmit={handleSubmit}>
        {/* Email */}
        <div style={{ marginBottom: "20px" }}>
          <input
            type="email"
            name="email"
            placeholder="Enter email"
            value={form.email}
            onChange={handleChange}
            required
            style={{ width: "100%", padding: "6px", border: "1px solid black", borderRadius: "4px" }}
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
            style={{ width: "100%", padding: "6px", border: "1px solid black", borderRadius: "4px" }}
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
          {loading ? "Logging in..." : "Login"}
        </button>
        <p>
          Don't have an account?
          <Link href="/signupPage" 
            style={{ color: "blue", textDecoration: "underline", marginLeft: "5px" }}
          >
            Signup here
          </Link>
        </p>
      </form>

      {message && (
        <p style={{ color: "green", marginTop: "10px" }}>{message}</p>
      )}

      {error && (
        <p style={{ color: "red", marginTop: "10px" }}>{error}</p>
      )}
    </div>
  );
}
