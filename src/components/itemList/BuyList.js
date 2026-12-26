import React, { useEffect, useState } from "react";
import ItemDetails from "./item_details";
import { API_BASE_URL } from "../../config/api";
import { formatPrice } from "../../utils/formatPrice";

const SOLD_EXPIRATION_DAYS = 3;

function isExpired(item) {
  if (!item.isSold || !item.soldAt) return false;
  const soldDate = new Date(item.soldAt);
  if (Number.isNaN(soldDate.getTime())) return false;
  const diffInDays = (Date.now() - soldDate.getTime()) / (1000 * 60 * 60 * 24);
  return diffInDays > SOLD_EXPIRATION_DAYS;
}

function BuyList() {
  const [buyList, setBuyList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedItemId, setSelectedItemId] = useState(null);

  useEffect(() => {
    let ignore = false;

    const fetchData = async () => {
      try {
        setError(null);
        const response = await fetch(`${API_BASE_URL}/items/buylist`);
        if (!response.ok) {
          throw new Error("Failed to load items.");
        }
        const data = await response.json();
        if (!ignore) {
          setBuyList(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message || "Unable to load items right now.");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    fetchData();
    return () => {
      ignore = true;
    };
  }, []);

  const visibleItems = buyList.filter((item) => !isExpired(item));

  return (
    <div className="buy-list" data-testid="buy-list">
      <h2>Buy List</h2>

      {selectedItemId ? (
        <ItemDetails
          itemId={selectedItemId}
          onBack={() => setSelectedItemId(null)}
        />
      ) : loading ? (
        <p data-testid="buy-list-loading">Loading items...</p>
      ) : error ? (
        <p className="error-message" role="alert" data-testid="buy-list-error">
          {error}
        </p>
      ) : visibleItems.length === 0 ? (
        <p data-testid="buy-list-empty">No items are currently listed.</p>
      ) : (
        <ul style={{ listStyleType: "none" }}>
          {visibleItems.map((item) => (
            <li
              key={item.id}
              data-testid={`buy-item-${item.id}`}
              className={`buy-item ${item.isSold ? "sold" : "clickable"}`}
              tabIndex={item.isSold ? undefined : 0}
              role={item.isSold ? undefined : "button"}
              onClick={() => {
                if (!item.isSold) setSelectedItemId(item.id);
              }}
              onKeyDown={(e) => {
                if (!item.isSold && (e.key === "Enter" || e.key === " ")) {
                  e.preventDefault();
                  setSelectedItemId(item.id);
                }
              }}
            >
              <h3>{item.itemName}</h3>
              <p>
                {item.isSold ? (
                  <span className="sold-label">❌ SOLD</span>
                ) : (
                  <>Price: {formatPrice(item.price)}</>
                )}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default BuyList;
