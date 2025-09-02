import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./Cart.module.css";
import { useCart } from "./CartContext";

export default function CartProduct() {
  const {cartItems, setCartItems}= useCart();
  const [showPopup, setShowPopup] = useState(false);
  const navigate = useNavigate();

  const getNumericPrice = (price) => {
    return parseFloat(String(price).replace(/[^\d.]/g, "")) || 0;
  };

  const increaseQty = (cartId) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.cartId === cartId ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  const decreaseQty = (cartId) => {
    setCartItems((prevItems) =>
      prevItems
        .map((item) =>
          item.cartId === cartId ? { ...item, qty: item.qty - 1 } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const total = cartItems.reduce(
    (sum, item) => sum + getNumericPrice(item.price) * item.qty,
    0
  );

  return (
    <>
      <div className={styles.cartContainer}>
        <div className={styles.cartBox}>
          <h2 style={{ textAlign: "center", marginBottom: 20 }}>Your Cart</h2>

          {cartItems.length === 0 ? (
            <p style={{ textAlign: "center" }}>Your cart is empty.</p>
          ) : (
            cartItems.map((item) => {
              const itemTotal = getNumericPrice(item.price) * item.qty;
              return (
                <div className={styles.cartItem} key={item.cartId}>
                  <img
                    src={item.image || item.img}
                    alt={item.title || item.name}
                  />

                  <div className={styles.cartItemDetails}>
                    <h4>{item.title || item.name}</h4>
                    <p>Rs. {getNumericPrice(item.price).toFixed(2)}</p>
                  </div>

                  <div className={styles.qtyControls}>
                    <button
                      className={styles.qtyBtn}
                      onClick={() => decreaseQty(item.cartId)}
                    >
                      −
                    </button>
                    <span className={styles.qtyDisplay}>{item.qty}</span>
                    <button
                      className={styles.qtyBtn}
                      onClick={() => increaseQty(item.cartId)}
                    >
                      +
                    </button>
                  </div>

                  <div className={styles.itemTotal}>
                    <strong>Rs. {itemTotal.toFixed(2)}</strong>
                  </div>
                </div>
              );
            })
          )}

          {cartItems.length > 0 && (
            <>
              <div className={styles.cartTotal}>
                <strong>Total:</strong>
                <span>Rs. {total.toFixed(2)}</span>
              </div>

              <button
                className={styles.checkoutBtn}
                onClick={() => setShowPopup(true)}
              >
                Proceed to Checkout
              </button>
            </>
          )}

          <div className={styles.alert}>⚠️ Added to cart</div>
        </div>
      </div>

      {showPopup && (
        <div className={styles.popup}>
          <div className={styles.popupContent}>
            <p>⚠️ Please confirm your order before proceeding.</p>
            <button
              className={styles.popupBtn}
              onClick={() => {
                setShowPopup(false);
                navigate("/order");
              }}
            >
              OK
            </button>
          </div>
        </div>
      )}
    </>
  );
}

