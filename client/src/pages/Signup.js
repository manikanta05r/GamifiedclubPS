import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();

  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
  });

  const signup = async () => {
    try {
      await axios.post("http://localhost:5000/api/auth/signup", data);
      alert("Account Created Successfully 🎉");
      navigate("/login");
    } catch (err) {
      alert(err.response?.data || "Signup Failed");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>

        {/* 🔥 Title */}
        <h1 style={styles.title}>Create Account ✨</h1>
        <p style={styles.subtitle}>Join the Club System</p>

        {/* Name */}
        <input
          style={styles.input}
          placeholder="Full Name"
          onChange={(e) =>
            setData({ ...data, name: e.target.value })
          }
        />

        {/* Email */}
        <input
          style={styles.input}
          type="email"
          placeholder="Email Address"
          onChange={(e) =>
            setData({ ...data, email: e.target.value })
          }
        />

        {/* Password */}
        <input
          style={styles.input}
          type="password"
          placeholder="Password"
          onChange={(e) =>
            setData({ ...data, password: e.target.value })
          }
        />

        {/* Role */}
        <div style={styles.roleBox}>
          <label>
            <input
              type="radio"
              value="student"
              checked={data.role === "student"}
              onChange={(e) =>
                setData({ ...data, role: e.target.value })
              }
            />
            Student
          </label>

          <label>
            <input
              type="radio"
              value="admin"
              onChange={(e) =>
                setData({ ...data, role: e.target.value })
              }
            />
            Admin
          </label>
        </div>

        {/* Button */}
        <button style={styles.button} onClick={signup}>
          Signup
        </button>

        {/* Login Link */}
        <p style={styles.text}>
          Already have an account?{" "}
          <span
            style={styles.link}
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </p>

      </div>
    </div>
  );
}

/* 🎨 STYLES */
const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(to right, #eef2f3, #dfe9f3)",
    fontFamily: "'Segoe UI', sans-serif",
  },
  card: {
    background: "white",
    padding: "40px",
    borderRadius: "15px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
    width: "350px",
    textAlign: "center",
  },
  title: {
    color: "#0b3c5d",
    marginBottom: "5px",
  },
  subtitle: {
    color: "#777",
    marginBottom: "20px",
    fontSize: "14px",
  },
  input: {
    width: "100%",
    padding: "12px",
    margin: "10px 0",
    borderRadius: "8px",
    border: "1px solid #ddd",
    background: "#fafafa",
    fontSize: "14px",
    outline: "none",
  },
  roleBox: {
    display: "flex",
    justifyContent: "space-around",
    margin: "15px 0",
    fontSize: "14px",
    color: "#333",
  },
  button: {
    width: "100%",
    padding: "12px",
    marginTop: "10px",
    borderRadius: "8px",
    border: "none",
    background: "linear-gradient(to right, #00c6ff, #0072ff)",
    color: "white",
    fontSize: "16px",
    cursor: "pointer",
    transition: "0.3s",
  },
  text: {
    marginTop: "15px",
    fontSize: "14px",
    color: "#555",
  },
  link: {
    color: "#0072ff",
    fontWeight: "bold",
    cursor: "pointer",
  },
};