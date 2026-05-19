import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";

import { AuthContext } from "../../context/AuthContext";

import "./index.css";

function Login() {
  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [error, setError] =
    useState("");

  const { login } =
    useContext(AuthContext);

  const navigate =
    useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError(
        "All fields required"
      );
      return;
    }

    const response =
      login(email, password);

    if (response.success) {
      navigate("/dashboard");
    } else {
      setError(
        response.message
      );
    }
  };

  return (
    <div className="auth-container">
      <form
        className="auth-form"
        onSubmit={handleSubmit}
      >
        <h1>
          CrediKhaata Login
        </h1>

        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) =>
            setEmail(
              e.target.value
            )
          }
        />

        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) =>
            setPassword(
              e.target.value
            )
          }
        />

        {error && (
          <p className="error">
            {error}
          </p>
        )}

        <button type="submit">
          Login
        </button>

        <p>
          New User?{" "}
          <Link to="/signup">
            Signup
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Login;