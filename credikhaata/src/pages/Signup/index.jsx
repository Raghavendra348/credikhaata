import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";

import { AuthContext } from "../../context/AuthContext";

import "./index.css";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] =
    useState("");
  const [password, setPassword] =
    useState("");

  const [error, setError] =
    useState("");

  const { signup } =
    useContext(AuthContext);

  const navigate =
    useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !name ||
      !email ||
      !password
    ) {
      setError(
        "All fields required"
      );
      return;
    }

    const response =
      signup({
        name,
        email,
        password,
      });

    if (
      response.success
    ) {
      alert(
        "Signup Successful"
      );

      navigate("/");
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
        <h1>Signup</h1>

        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) =>
            setName(
              e.target.value
            )
          }
        />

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
          Signup
        </button>
      </form>
    </div>
  );
}

export default Signup;