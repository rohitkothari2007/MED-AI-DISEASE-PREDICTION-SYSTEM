import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {

    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleRegister = async (e) => {

        e.preventDefault();

        if (!username || !email || !password) {

            alert("All fields required");
            return;

        }

        try {

            const response = await fetch(
                "http://127.0.0.1:5000/register",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({

                        username: username,
                        email: email,
                        password: password

                    })

                }
            );

            const data = await response.json();

            console.log("Register Response:", data);

            if (response.ok) {

                alert("Registration successful");

                navigate("/login");

            } else {

                // FIXED MESSAGE DISPLAY

                alert(
                    data.message ||
                    data.error ||
                    "Registration failed"
                );

            }

        } catch (error) {

            console.error(
                "Register error:",
                error
            );

            alert("Server error");

        }

    };

    return (

        <div className="auth-container">

            <h2>Create Account</h2>

            <form onSubmit={handleRegister}>

                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) =>
                        setUsername(e.target.value)
                    }
                />

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) =>
                        setEmail(e.target.value)
                    }
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) =>
                        setPassword(e.target.value)
                    }
                />

                <button type="submit">

                    Register

                </button>

            </form>

        </div>

    );
}

export default Register;