import React, { useState, useEffect } from "react";
import UserItems from "./UserItems";
import { API_BASE_URL } from "../../config/api";

function UserProfile({ userData, onUpdateUser }) {
  const [isEditingContact, setIsEditingContact] = useState(false);
  const [preferredContact, setPreferredContact] = useState("");
  const [submitStatus, setSubmitStatus] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isEditingContact) {
      const current = userData?.preferredContact;
      setPreferredContact(current && current !== "None" ? current : "");
    }
  }, [userData, isEditingContact]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!userData?.id) return;

    const trimmedContact = preferredContact.trim();
    const valueToSave = trimmedContact || "None";

    try {
      setSaving(true);
      setSubmitStatus("");
      const res = await fetch(`${API_BASE_URL}/update/user/profile`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          userId: userData.id,
          preferredContact: valueToSave,
        }),
      });

      if (res.ok) {
        if (onUpdateUser) {
          onUpdateUser({ ...userData, preferredContact: valueToSave });
        }
        setIsEditingContact(false);
        setSubmitStatus("Contact saved!");
      } else {
        setSubmitStatus("Failed to save contact.");
      }
    } catch (err) {
      console.error("Error submitting contact information:", err);
      setSubmitStatus("Error occurred while saving.");
    } finally {
      setSaving(false);
    }
  };

  if (!userData) {
    return (
      <div className="user-profile" data-testid="profile-auth-notice">
        <h2>User Profile</h2>
        <p>Please log in to view your profile and manage your listings.</p>
      </div>
    );
  }

  const currentContact = userData.preferredContact || "None";
  const hasContact = currentContact !== "None";

  return (
    <div className="user-profile" data-testid="user-profile">
      <h2>User Profile</h2>
      <p>
        <strong>Name:</strong> {userData.username || "N/A"}
      </p>
      <p>
        <strong>Email:</strong> {userData.email || "N/A"}
      </p>

      <div className="user-profile-Contact-info">
        <h3>Contact Information</h3>
        {isEditingContact ? (
          <form onSubmit={handleSubmit}>
            <label htmlFor="preferred-contact-input">Preferred Contact:</label>
            <input
              id="preferred-contact-input"
              data-testid="preferred-contact-input"
              type="text"
              name="preferredContact"
              value={preferredContact}
              onChange={(e) => setPreferredContact(e.target.value)}
              placeholder="Enter email, phone, or handle"
            />
            <div className="contact-actions">
              <button
                type="submit"
                data-testid="save-contact-btn"
                disabled={saving}
              >
                {saving ? "Saving..." : "Save"}
              </button>
              <button
                type="button"
                className="cancel-btn"
                data-testid="cancel-contact-btn"
                onClick={() => {
                  setIsEditingContact(false);
                  setSubmitStatus("");
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <div>
            <p data-testid="preferred-contact-value">
              <strong>Preferred Contact:</strong> {currentContact}
            </p>
            <button
              type="button"
              data-testid="edit-contact-btn"
              onClick={() => {
                setPreferredContact(hasContact ? currentContact : "");
                setSubmitStatus("");
                setIsEditingContact(true);
              }}
            >
              {hasContact ? "Edit Contact" : "Add Contact"}
            </button>
          </div>
        )}
        {submitStatus && (
          <p role="status" data-testid="contact-status">
            {submitStatus}
          </p>
        )}
      </div>

      <div className="user-profile-items">
        <UserItems userId={userData.id} />
      </div>
    </div>
  );
}

export default UserProfile;
