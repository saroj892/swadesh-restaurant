import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./Payment.module.css";
import { useCart } from "../Cart/CartContext";

export default function Payment() {
  const {cartItems, setCartItems}=useCart();
  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState("");
  const [paymentDetails, setPaymentDetails] = useState({
    esewaId: "",
    imePayMobile: "",
    bankLoginType: "phone", 
    bankPhone: "",
    bankAccount: "",
  });

  const [confirmType, setConfirmType] = useState("otp"); 
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [showConfirmSection, setShowConfirmSection] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    if (
      (name === "esewaId" ||
        name === "imePayMobile" ||
        name === "bankPhone") &&
      value.length > 10
    ) {
      alert("Only 10 digits allowed.");
      return;
    }
    if (name === "otp" && value.length > 6) return; 

    setPaymentDetails((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleOtpChange = (e) => {
    const val = e.target.value;
    if (val.length <= 6 && /^\d*$/.test(val)) setOtp(val);
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
  };

  
  const validatePassword = (pass) => {
    const minLength = 8;
    const symbolRegex = /[!@#$%^&*(),.?":{}|<>]/;
    const charRegex = /[a-zA-Z]/;
    return (
      pass.length >= minLength && symbolRegex.test(pass) && charRegex.test(pass)
    );
  };

  const validatePaymentDetails = () => {
    switch (paymentMethod) {
      case "esewa":
        if (paymentDetails.esewaId.length !== 10) {
          alert("eSewa ID must be exactly 10 digits.");
          return false;
        }
        if (paymentDetails.esewaId[0] !== "9") {
          alert("eSewa ID must start with 98,97,96.");
          return false;
        }
        break;

      case "imepay":
        if (paymentDetails.imePayMobile.length !== 10) {
          alert("IME Pay mobile number must be exactly 10 digits.");
          return false;
        }
        if (paymentDetails.imePayMobile[0] !== "9") {
          alert("IME Pay mobile number must start with 9");
          return false;
        }
        break;

      case "bank":
        if (paymentDetails.bankLoginType === "phone") {
          if (paymentDetails.bankPhone.length !== 10) {
            alert("Bank login phone number must be exactly 10 digits.");
            return false;
          }
          if (paymentDetails.bankPhone[0] !== "9") {
            alert("Bank login phone number must start with 9");
            return false;
          }
        } else {
          if (paymentDetails.bankAccount.length !== 16) {
            alert("Bank account number must be exactly 16 digits.");
            return false;
          }
          if (!/^\d+$/.test(paymentDetails.bankAccount)) {
            alert("Bank account number must contain digits only.");
            return false;
          }
        }
        break;

      default:
        alert("Please select a payment method.");
        return false;
    }
    return true;
  };

  const handleSendOtp = () => {
    if (!validatePaymentDetails()) return;

    alert("OTP sent!"); 
    setShowConfirmSection(true);
    setConfirmType("otp");
    setOtp("");
    setPassword("");
  };

  const handleConfirmPayment = () => {
    if (!validatePaymentDetails()) return;

    if (confirmType === "otp") {
      if (otp.length !== 6) {
        alert("Enter OTP");
        return;
      }
    } else {
      if (!validatePassword(password)) {
        alert(
          "Password must be at least 8 characters, include a symbol and a letter."
        );
        return;
      }
    }

    let orderedItems = JSON.parse(localStorage.getItem("orderedItems") || "[]");

    cartItems.forEach((newItem) => {
      const index = orderedItems.findIndex((item) => item.id === newItem.id);
      if (index !== -1) {
        orderedItems[index].qty += newItem.qty;
      } else {
        orderedItems.push({ ...newItem });
      }
    });

    localStorage.setItem("orderedItems", JSON.stringify(orderedItems));
    setCartItems([]); // Clear cart

    alert(`Payment successful!\nMethod: ${paymentMethod}\n${confirmType.toUpperCase()}: ${
      confirmType === "otp" ? otp : "*****"
    }`);

    setPaymentMethod("");
    setPaymentDetails({
      esewaId: "",
      imePayMobile: "",
      bankLoginType: "phone",
      bankPhone: "",
      bankAccount: "",
    });
    setOtp("");
    setPassword("");
    setShowConfirmSection(false);
    setConfirmType("otp");

    navigate("/order");
  };

  return (
    <div className={styles.container}>
      <h2>Choose Payment Method</h2>

      <div className={styles.option}>
        <input
          type="radio"
          id="esewa"
          name="paymentMethod"
          value="esewa"
          checked={paymentMethod === "esewa"}
          onChange={(e) => {
            setPaymentMethod(e.target.value);
            setShowConfirmSection(false);
          }}
        />
        <label htmlFor="esewa">eSewa</label>
      </div>

      {paymentMethod === "esewa" && (
        <div className={styles.inputGroup}>
          <label>eSewa ID:</label>
          <input
            type="number"
            name="esewaId"
            value={paymentDetails.esewaId}
            onChange={handleInputChange}
            placeholder="Enter your eSewa ID (10 digits, starts with 9)"
            maxLength={10}
          />
        </div>
      )}

      <div className={styles.option}>
        <input
          type="radio"
          id="imepay"
          name="paymentMethod"
          value="imepay"
          checked={paymentMethod === "imepay"}
          onChange={(e) => {
            setPaymentMethod(e.target.value);
            setShowConfirmSection(false);
          }}
        />
        <label htmlFor="imepay">IME Pay</label>
      </div>

      {paymentMethod === "imepay" && (
        <div className={styles.inputGroup}>
          <label>IME Pay Mobile Number:</label>
          <input
            type="number"
            name="imePayMobile"
            value={paymentDetails.imePayMobile}
            onChange={handleInputChange}
            placeholder="Enter your IME Pay mobile number (10 digits, starts with 9)"
            maxLength={10}
          />
        </div>
      )}

      <div className={styles.option}>
        <input
          type="radio"
          id="bank"
          name="paymentMethod"
          value="bank"
          checked={paymentMethod === "bank"}
          onChange={(e) => {
            setPaymentMethod(e.target.value);
            setShowConfirmSection(false);
          }}
        />
        <label htmlFor="bank">Bank Transfer</label>
      </div>

      {paymentMethod === "bank" && (
        <>
          <div className={styles.bankLoginType}>
            <label>
              <input
                type="radio"
                name="bankLoginType"
                value="phone"
                checked={paymentDetails.bankLoginType === "phone"}
                onChange={(e) =>
                  setPaymentDetails((prev) => ({
                    ...prev,
                    bankLoginType: e.target.value,
                  }))
                }
              />
              Login with Phone Number
            </label>

            <label>
              <input
                type="radio"
                name="bankLoginType"
                value="account"
                checked={paymentDetails.bankLoginType === "account"}
                onChange={(e) =>
                  setPaymentDetails((prev) => ({
                    ...prev,
                    bankLoginType: e.target.value,
                  }))
                }
              />
              Login with Account Number
            </label>
          </div>

          {paymentDetails.bankLoginType === "phone" ? (
            <div className={styles.inputGroup}>
              <label>Bank Login Phone Number:</label>
              <input
                type="number"
                name="bankPhone"
                value={paymentDetails.bankPhone}
                onChange={handleInputChange}
                placeholder="Enter your phone number (10 digits, starts with 98,97,96)"
                maxLength={10}
              />
            </div>
          ) : (
            <div className={styles.inputGroup}>
              <label>Bank Account Number:</label>
              <input
                type="number"
                name="bankAccount"
                value={paymentDetails.bankAccount}
                onChange={handleInputChange}
                placeholder="Enter your 16 digit bank account number"
                maxLength={16}
              />
            </div>
          )}
        </>
      )}

      {paymentMethod && !showConfirmSection && (
        <button className={styles.sendOtpButton} onClick={handleSendOtp}>
          Send OTP
        </button>
      )}

      {showConfirmSection && (
        <div className={styles.confirmSection}>
          <div className={styles.toggleGroup}>
            <label>
              <input
                type="radio"
                name="confirmType"
                value="otp"
                checked={confirmType === "otp"}
                onChange={() => {
                  setConfirmType("otp");
                  setPassword("");
                }}
              />
              OTP
            </label>
            <label>
              <input
                type="radio"
                name="confirmType"
                value="password"
                checked={confirmType === "password"}
                onChange={() => {
                  setConfirmType("password");
                  setOtp("");
                }}
              />
              Password
            </label>
          </div>

          {confirmType === "otp" ? (
            <div className={styles.inputGroup}>
              <label>Enter OTP (6 digits):</label>
              <input
                type="text"
                value={otp}
                onChange={handleOtpChange}
                placeholder="Enter OTP"
                maxLength={6}
              />
            </div>
          ) : (
            <div className={styles.inputGroup}>
              <label>Enter Password:</label>
              <input
                type="password"
                value={password}
                onChange={handlePasswordChange}
                placeholder="At least 8 characters with symbol & letter"
              />
            </div>
          )}

          <button className={styles.confirmButton} onClick={handleConfirmPayment}>
            Confirm Payment
          </button>
        </div>
      )}
    </div>
  );
}


