import React, { useState } from "react";
import { API_BASE_URL } from "../../config/api";

const INITIAL_SIGNUP_STATE = {
  username: "",
  email: "",
  password: "",
  confirmPassword: "",
  PreferredContact: "None",
};

function Signupform({ closePopup }) {
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState(INITIAL_SIGNUP_STATE);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleClose = () => {
    setFormData(INITIAL_SIGNUP_STATE);
    setError(null);
    setSuccessMsg(null);
    if (closePopup) {
      closePopup();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setSubmitting(true);
      const response = await fetch(`${API_BASE_URL}/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const msg = await response.text();
        throw new Error(msg || "Signup failed.");
      }

      setFormData(INITIAL_SIGNUP_STATE);
      setSuccessMsg("Account created! You can now log in.");
    } catch (err) {
      setError(err.message || "Unable to complete registration.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="signup-form" data-testid="signup-form">
      <button
        type="button"
        className="close-btn"
        aria-label="Close sign up form"
        data-testid="signup-close-btn"
        onClick={handleClose}
      >
        X
      </button>
      <h2>Sign Up</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="username"
          aria-label="Username"
          data-testid="signup-username"
          placeholder="Username"
          required
          value={formData.username}
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          aria-label="Email"
          data-testid="signup-email"
          placeholder="Email"
          required
          value={formData.email}
          onChange={handleChange}
        />
        <input
          type="password"
          name="password"
          aria-label="Password"
          data-testid="signup-password"
          placeholder="Password"
          required
          value={formData.password}
          onChange={handleChange}
        />
        <input
          type="password"
          name="confirmPassword"
          aria-label="Confirm Password"
          data-testid="signup-confirm-password"
          placeholder="Confirm Password"
          required
          value={formData.confirmPassword}
          onChange={handleChange}
        />
        {error && (
          <p className="error-message" role="alert" data-testid="signup-error">
            {error}
          </p>
        )}
        {successMsg && (
          <p
            className="success-message"
            role="status"
            data-testid="signup-success"
          >
            {successMsg}
          </p>
        )}
        <button
          type="submit"
          data-testid="signup-submit-btn"
          disabled={submitting}
        >
          {submitting ? "Signing up..." : "Sign Up"}
        </button>
      </form>
    </div>
  );
}

export default Signupform;
