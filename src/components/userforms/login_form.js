import React, { useState } from "react";
import { API_BASE_URL } from "../../config/api";

function Login({ setUserData, closePopup }) {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    const username = formData.username.trim();
    if (!username || !formData.password) {
      setError("Please enter both username and password.");
      return;
    }

    try {
      setSubmitting(true);
      const res = await fetch(`${API_BASE_URL}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          Username: username,
          Password: formData.password,
        }),
      });

      if (!res.ok) {
        const msg = await res.text();
        setError(msg || "Login failed. Please check your credentials.");
        return;
      }

      const userRes = await fetch(
        `${API_BASE_URL}/login/user/${encodeURIComponent(username)}`,
        {
          method: "GET",
          credentials: "include",
        }
      );

      if (!userRes.ok) {
        setError("Logged in, but failed to load your profile. Please try again.");
        return;
      }

      const data = await userRes.json();
      setUserData(data);
      closePopup();
    } catch (err) {
      setError("Unable to reach the server. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="login-form" data-testid="login-form">
      <button
        type="button"
        className="close-btn"
        aria-label="Close login form"
        data-testid="login-close-btn"
        onClick={closePopup}
      >
        X
      </button>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="username"
          aria-label="Username"
          data-testid="login-username"
          value={formData.username}
          onChange={(e) =>
            setFormData({ ...formData, username: e.target.value })
          }
          placeholder="Username"
          required
        />
        <input
          type="password"
          name="password"
          aria-label="Password"
          data-testid="login-password"
          value={formData.password}
          onChange={(e) =>
            setFormData({ ...formData, password: e.target.value })
          }
          placeholder="Password"
          required
        />
        {error && (
          <p className="error-message" role="alert" data-testid="login-error">
            {error}
          </p>
        )}
        <button
          type="submit"
          data-testid="login-submit-btn"
          disabled={submitting}
        >
          {submitting ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}

export default Login;
