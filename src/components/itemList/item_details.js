import React, { useState, useEffect } from "react";
import { API_BASE_URL } from "../../config/api";
import { formatPrice } from "../../utils/formatPrice";

function ItemDetails({ itemId, onBack }) {
  const [itemDetails, setItemDetails] = useState(null);
  const [error, setError] = useState(null);
  const [showSellerPopup, setShowSellerPopup] = useState(false);

  useEffect(() => {
    let ignore = false;
    setItemDetails(null);
    setError(null);
    setShowSellerPopup(false);

    const fetchItemDetails = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/items/${itemId}`);
        if (!response.ok) {
          throw new Error("Failed to load item details.");
        }
        const data = await response.json();
        if (!ignore) {
          setItemDetails(data);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message || "Unable to load item details.");
        }
      }
    };

    fetchItemDetails();
    return () => {
      ignore = true;
    };
  }, [itemId]);

  if (error) {
    return (
      <div className="item-details" data-testid="item-details">
        <button
          type="button"
          className="back-btn"
          data-testid="back-btn"
          onClick={onBack}
        >
          Back
        </button>
        <p className="error-message" role="alert">
          Error: {error}
        </p>
      </div>
    );
  }

  if (!itemDetails) {
    return <div data-testid="item-details-loading">Loading...</div>;
  }

  return (
    <div className="item-details" data-testid="item-details">
      <button
        type="button"
        className="back-btn"
        data-testid="back-btn"
        onClick={onBack}
      >
        Back
      </button>
      <h2>{itemDetails.itemName}</h2>
      <p>Price: {formatPrice(itemDetails.price)}</p>
      <p>Description: {itemDetails.description}</p>
      <p>Seller: {itemDetails.sellerUsername}</p>

      <button
        type="button"
        className="interested-btn"
        data-testid="interested-btn"
        onClick={() => setShowSellerPopup(true)}
      >
        Interested!
      </button>

      {showSellerPopup && (
        <div className="popup" data-testid="seller-popup">
          <h3>Seller Information</h3>
          <p>Username: {itemDetails.sellerUsername}</p>
          <p>
            Preferred Contact: {itemDetails.sellerContact || "Not provided"}
          </p>
          <button
            type="button"
            data-testid="close-seller-popup-btn"
            onClick={() => setShowSellerPopup(false)}
          >
            Close
          </button>
        </div>
      )}
    </div>
  );
}

export default ItemDetails;
