import React, { useState, useEffect } from "react";
import { API_BASE_URL } from "../../config/api";

const INITIAL_FORM_STATE = {
  itemName: "",
  description: "",
  priceOption: "set", // "set" or "negotiable"
  price: "",
};

function SellForm({ userData }) {
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);

  useEffect(() => {
    if (!successMsg) return;
    const timer = setTimeout(() => {
      setSuccessMsg(null);
    }, 3000);
    return () => clearTimeout(timer);
  }, [successMsg]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const resetForm = () => {
    setFormData(INITIAL_FORM_STATE);
    setError(null);
    setSuccessMsg(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!userData?.id) {
      setError("Please log in to list an item for sale.");
      return;
    }

    const trimmedName = formData.itemName.trim();
    const trimmedDesc = formData.description.trim();
    const isNegotiable = formData.priceOption === "negotiable";
    const finalPrice = isNegotiable ? "Negotiable" : formData.price.trim();

    if (!trimmedName || !trimmedDesc || !finalPrice) {
      setError("Please fill in all fields.");
      return;
    }

    if (!isNegotiable && (Number.isNaN(Number(finalPrice)) || Number(finalPrice) <= 0)) {
      setError("Please enter a valid positive price.");
      return;
    }

    try {
      setSubmitting(true);
      const res = await fetch(`${API_BASE_URL}/items/selling/details`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          itemName: trimmedName,
          description: trimmedDesc,
          price: finalPrice,
          userId: Number(userData.id),
        }),
      });

      if (!res.ok) {
        const msg = await res.text();
        throw new Error(msg || "Failed to submit item.");
      }

      setFormData(INITIAL_FORM_STATE);
      setSuccessMsg("Item listed successfully!");
    } catch (err) {
      setError(err.message || "Failed to submit item.");
    } finally {
      setSubmitting(false);
    }
  };

  if (!userData) {
    return (
      <div className="sell-form" data-testid="sell-auth-notice">
        <h2>Sell Item</h2>
        <p>Please log in to list an item for sale.</p>
      </div>
    );
  }

  return (
    <div className="sell-form" data-testid="sell-form">
      <h2>Sell Item</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="sell-item-name">Item Name</label>
        <input
          id="sell-item-name"
          data-testid="sell-item-name"
          type="text"
          name="itemName"
          placeholder="Item Name"
          value={formData.itemName}
          onChange={handleChange}
          required
        />

        <label htmlFor="sell-description">Description</label>
        <textarea
          id="sell-description"
          data-testid="sell-description"
          name="description"
          placeholder="Description (Max 250 characters)"
          maxLength={250}
          value={formData.description}
          onChange={handleChange}
          required
        />

        <label htmlFor="sell-price-option">Price Option</label>
        <select
          id="sell-price-option"
          data-testid="sell-price-option"
          name="priceOption"
          value={formData.priceOption}
          onChange={handleChange}
        >
          <option value="set">Set Price</option>
          <option value="negotiable">Negotiable</option>
        </select>

        {formData.priceOption === "set" && (
          <>
            <label htmlFor="sell-price">Price ($)</label>
            <input
              id="sell-price"
              data-testid="sell-price"
              type="number"
              name="price"
              min="0.01"
              step="0.01"
              placeholder="Enter price"
              value={formData.price}
              onChange={handleChange}
              required
            />
          </>
        )}

        <button
          type="submit"
          data-testid="sell-submit-btn"
          disabled={submitting}
        >
          {submitting ? "Listing..." : "Sell"}
        </button>
      </form>
      {error && (
        <p className="error" role="alert" data-testid="sell-error">
          {error}
        </p>
      )}
      {successMsg && (
        <p className="success" role="status" data-testid="sell-success">
          {successMsg}
        </p>
      )}
      <button
        type="button"
        className="reset-btn"
        data-testid="sell-reset-btn"
        onClick={resetForm}
      >
        Reset
      </button>
    </div>
  );
}

export default SellForm;
