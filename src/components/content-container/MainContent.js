import React, { useState } from "react";
import SellForm from "../SellForms/Sell";
import BuyList from "../itemList/BuyList";
import UserProfile from "../UserProfile/UserProfile";

function MainContent({ userData, onUpdateUser }) {
  const [viewMode, setViewMode] = useState("buy");

  return (
    <div className="main-content">
      <h1>Welcome to the Buy-Sell App</h1>
      <p>Here you can buy and sell items easily.</p>
      <nav className="main-nav" aria-label="Main sections">
        <button
          type="button"
          className={`btn btn-secondary ${viewMode === "buy" ? "active" : ""}`}
          aria-pressed={viewMode === "buy"}
          data-testid="nav-buy"
          onClick={() => setViewMode("buy")}
        >
          Buy Item
        </button>
        <button
          type="button"
          className={`btn btn-primary ${viewMode === "sell" ? "active" : ""}`}
          aria-pressed={viewMode === "sell"}
          data-testid="nav-sell"
          onClick={() => setViewMode("sell")}
        >
          Sell Item
        </button>
        <button
          type="button"
          className={`btn btn-info ${viewMode === "profile" ? "active" : ""}`}
          aria-pressed={viewMode === "profile"}
          data-testid="nav-profile"
          onClick={() => setViewMode("profile")}
        >
          Profile
        </button>
      </nav>

      {viewMode === "sell" && <SellForm userData={userData} />}
      {viewMode === "buy" && <BuyList />}
      {viewMode === "profile" && (
        <UserProfile userData={userData} onUpdateUser={onUpdateUser} />
      )}
    </div>
  );
}

export default MainContent;
