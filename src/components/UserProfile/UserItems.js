import React, { useState, useEffect } from "react";
import { API_BASE_URL } from "../../config/api";
import { formatPrice } from "../../utils/formatPrice";

function UserItems({ userId }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!userId) {
      setItems([]);
      setLoading(false);
      return;
    }

    let ignore = false;

    const fetchUserItems = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(`${API_BASE_URL}/items/user/${userId}`, {
          credentials: "include",
        });
        if (!response.ok) throw new Error("Failed to load items.");
        const data = await response.json();
        if (!ignore) {
          setItems(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message || "Failed to load items.");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    fetchUserItems();
    return () => {
      ignore = true;
    };
  }, [userId]);

  const markItemAsSold = async (itemId) => {
    try {
      setError(null);
      const res = await fetch(`${API_BASE_URL}/items/${itemId}/mark-sold`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
      });

      if (!res.ok) throw new Error("Failed to mark item as sold.");

      setItems((prev) =>
        prev.map((item) =>
          item.id === itemId ? { ...item, isSold: true } : item
        )
      );
    } catch (err) {
      setError(err.message || "Failed to mark item as sold.");
    }
  };

  const deleteItem = async (itemId) => {
    try {
      setError(null);
      const res = await fetch(`${API_BASE_URL}/items/${itemId}/delete-item`, {
        method: "DELETE",
        credentials: "include",
      });
      if (!res.ok) throw new Error("Delete failed.");
      setItems((prev) => prev.filter((item) => item.id !== itemId));
    } catch (err) {
      setError(err.message || "Delete failed.");
    }
  };

  return (
    <div className="user-owned-items" data-testid="user-items">
      <h2>Your displayed items:</h2>
      {error && (
        <p className="error-message" role="alert">
          {error}
        </p>
      )}
      {loading ? (
        <p>Loading your items...</p>
      ) : items.length === 0 ? (
        <p data-testid="user-items-empty">You haven&apos;t listed any items yet.</p>
      ) : (
        <ol>
          {items.map((item) => (
            <li
              key={item.id}
              data-testid={`user-item-${item.id}`}
              className={item.isSold ? "sold" : ""}
            >
              <h4>{item.itemName}</h4>
              <p>Price: {formatPrice(item.price)}</p>
              <button
                type="button"
                data-testid={`mark-sold-btn-${item.id}`}
                onClick={() => markItemAsSold(item.id)}
                disabled={item.isSold}
              >
                {item.isSold ? "Marked as Sold" : "Mark as Sold"}
              </button>
              <button
                type="button"
                data-testid={`delete-item-btn-${item.id}`}
                onClick={() => deleteItem(item.id)}
              >
                Delete Item
              </button>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

export default UserItems;
