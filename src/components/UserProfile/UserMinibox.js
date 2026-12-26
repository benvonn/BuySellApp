import React, { useState } from "react";
import Login from "../userforms/login_form";
import Signupform from "../userforms/signup_form";

function UserMenu({ setUserData }) {
  const [activePopup, setActivePopup] = useState(null);

  const closePopup = () => setActivePopup(null);

  return (
    <div className="user-menu" data-testid="user-menu">
      <div className="forms">
        <button
          type="button"
          className="btn btn-primary"
          data-testid="open-login-btn"
          onClick={() => setActivePopup("login")}
        >
          Login
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          data-testid="open-signup-btn"
          onClick={() => setActivePopup("signup")}
        >
          Sign Up
        </button>

        {activePopup === "login" && (
          <Login setUserData={setUserData} closePopup={closePopup} />
        )}
        {activePopup === "signup" && (
          <Signupform closePopup={closePopup} />
        )}
      </div>
    </div>
  );
}

export default UserMenu;
