import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./Order.module.css";
import { useCart } from "../Cart/CartContext";

export default function Order() {
  const {cartItems, setCartItems}=useCart();
  const navigate = useNavigate();
  const [currentItems, setCurrentItems] = useState(cartItems);

  const [orderedItems, setOrderedItems] = useState(() => {
    const stored = localStorage.getItem("orderedItems");
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    setCurrentItems(cartItems);
  }, [cartItems]);

  useEffect(() => {
    setCartItems(currentItems);
  }, [currentItems, setCartItems]);

  useEffect(() => {
    localStorage.setItem("orderedItems", JSON.stringify(orderedItems));
  }, [orderedItems]);

// useEffect(() => {
//   if (isOrderConfirmed) {
//     setCurrentItems([]);
//     setCartItems([]);
//     localStorage.setItem("orderedItems", JSON.stringify(orderedItems));
//     navigate("/payment");
//   }
// }, [isOrderConfirmed]);
  const [isOrderConfirmed, setIsOrderConfirmed] = useState(false); // Add this

  const parsePrice = (price) => {
    return parseFloat(String(price).replace(/[^\d.]/g, "")) || 0;
  };

  const handleCancel = (cartId, inCurrent = true) => {
    if (inCurrent) {
      const confirmed = window.confirm("Are you sure you want to cancel this item?");
      if (confirmed) {
        const updated = currentItems.filter((item) => item.cartId !== cartId);
        // setCurrentItems(updated);
        setCartItems(updated);
        alert("Cancelled from current order");
      }
      return;
    }

    const itemToCancel = orderedItems.find((item) => item.cartId === cartId);
    if (!itemToCancel) return;

    const confirmed = window.confirm(
      `Are you sure you want to cancel "${itemToCancel.name || itemToCancel.title}" from ordered items?`
    );
    if (confirmed) {
      const updatedOrdered = orderedItems.filter((item) => item.cartId !== cartId);
      setOrderedItems(updatedOrdered);
      alert(`Cancelled "${itemToCancel.name || itemToCancel.title}" from ordered items`);
    }
  };

  const total = currentItems.reduce(
    (sum, item) => sum + item.qty * parsePrice(item.price),
    0
  );

  const handleBuyNow = () => {
    if (currentItems.length === 0) {
      alert("No items to order!");
      return;
    }

    setOrderedItems((prevOrdered) => {
      const mergedMap = new Map();

      // Add previous ordered items to the map
      prevOrdered.forEach((item) => {
        mergedMap.set(item.cartId, { ...item });
      });

      // Merge current items, summing quantities if already ordered
      currentItems.forEach((item) => {
        if (mergedMap.has(item.cartId)) {
          mergedMap.get(item.cartId).qty += item.qty;
        } else {
          mergedMap.set(item.cartId, { ...item });
        }
      });

      const newOrderedItems = Array.from(mergedMap.values());

      // Clear current cart
      setCurrentItems([]);
      setCartItems([]);

      // Update localStorage immediately
      localStorage.setItem("orderedItems", JSON.stringify(newOrderedItems));

      // Navigate to payment page
      navigate("/payment");

      return newOrderedItems;
    });
  };

  return (
    <div className={styles.orderPage}>
      <h2>🧾 Order Review</h2>

      {/* CURRENT ORDER */}
      <h3>Current Order</h3>
      {currentItems.length === 0 ? (
        <p className={styles.empty}>No items in your current order.</p>
      ) : (
        <>
          <div className={styles.orderList}>
            {currentItems.map((item) => (
              <div className={styles.orderItem} key={item.cartId}>
                <img
                  src={item.img || item.image}
                  alt={item.name || item.title}
                  className={styles.img}
                />
                <div className={styles.details}>
                  <div className={styles.itemTop}>
                    <h4>{item.name || item.title}</h4>
                    <p>Quantity: {item.qty}</p>
                    <p>Price: Rs.{parsePrice(item.price).toFixed(2)}</p>
                    <p>Total: Rs.{(item.qty * parsePrice(item.price)).toFixed(2)}</p>
                  </div>
                  <button
                    className={styles.cancelBtn}
                    onClick={() => handleCancel(item.cartId, true)}
                  >
                    ❌ Cancel
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.totalBox}>
            <button className={styles.buyBtn} onClick={handleBuyNow}>
              Buy Now - Rs.{total.toFixed(2)}
            </button>
          </div>
        </>
      )}

      {/* ORDERED ITEMS */}
      <h3 style={{ marginTop: 40 }}>Already Ordered Items</h3>
      {orderedItems.length === 0 ? (
        <p className={styles.empty}>No items ordered yet.</p>
      ) : (
        <div className={styles.orderList}>
          {orderedItems.map((item) => (
            <div
              className={styles.orderItem}
              key={"ordered-" + (item.cartId || item.id)}
            >
              <img
                src={item.img || item.image}
                alt={item.name || item.title}
                className={styles.img}
              />
              <div className={styles.details}>
                <div className={styles.itemTop}>
                  <h4>{item.name || item.title}</h4>
                  <p>Quantity: {item.qty}</p>
                  <p>Price: Rs.{parsePrice(item.price).toFixed(2)}</p>
                  <p>Total: Rs.{(item.qty * parsePrice(item.price)).toFixed(2)}</p>
                </div>
                <button
                  className={styles.cancelBtn}
                  onClick={() => handleCancel(item.cartId || item.id, false)}
                >
                  ❌ Cancel
                </button>
              </div>
              <div className={styles.orderedBadge}>Ordered</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
