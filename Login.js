import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

  // Navigation
  const navigate = useNavigate();

  // State variables
  const [role, setRole] = useState("Patient");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);

  // ===============================
  // LOGIN FUNCTION
  // ===============================

  const handleLogin = async () => {

    // Check empty fields
    if (!username || !password) {

      alert("Please enter username and password");

      return;

    }

    try {

      const response = await fetch(
        "http://127.0.0.1:5000/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            username: username,
            password: password
          })
        }
      );

      const data = await response.json();

      console.log("Login Response:", data);

      // If login success
      if (response.ok) {

        alert(data.message || "Login successful");

        navigate("/dashboard");

      }

      // If login failed
      else {

        alert(data.error || "Invalid credentials");

      }

    }

    catch (error) {

      console.error("Login Error:", error);

      alert("Server error. Try again.");

    }

  };

  return (

    <div className="container">

      {/* Title */}

      <h1>
        🩺 Automated Disease Prediction System
      </h1>

      <p className="tagline">
        AI-Powered Disease Prediction Using Machine Learning
      </p>

      <h2>
        Login
      </h2>

      {/* Role Selection */}

      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
      >

        <option>Patient</option>
        <option>Doctor</option>
        <option>Admin</option>

      </select>

      <br />

      {/* Username */}

      <input
        type="text"
        placeholder="Enter Username"
        value={username}
        onChange={(e) =>
          setUsername(e.target.value)
        }
      />

      <br />

      {/* Password */}

      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) =>
          setPassword(e.target.value)
        }
      />

      <br />

      {/* Remember Me */}

      <label>

        <input
          type="checkbox"
          checked={remember}
          onChange={(e) =>
            setRemember(e.target.checked)
          }
        />

        Remember Me

      </label>

      <br />

      {/* Login Button */}

      <button onClick={handleLogin}>

        Login

      </button>

      {/* Forgot Password */}

      <p
        className="link"
        onClick={() =>
          alert("Forgot Password feature coming soon")
        }
        style={{ cursor: "pointer" }}
      >

        Forgot Password?

      </p>

      {/* Register Navigation */}

      <p
        className="link"
        onClick={() => navigate("/register")}
        style={{ cursor: "pointer" }}
      >

        Create New Account

      </p>

    </div>

  );

}

export default Login;