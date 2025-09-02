import React, { useState } from 'react';
import Styles from './Login.module.css'; 

const LoginPage = () => {
  const [form, setForm] = useState({
    email: '',
    password: '',
    confirmPassword: '', // Added for signup
  });
  const [error, setError] = useState('');
  const [isSignUp, setIsSignUp] = useState(false); // New state to toggle between login/signup

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Basic email validation function
const validateEmail = (email) => {
  return (
    email.includes('@') &&
    email.includes('.') &&
    !email.startsWith('@') &&
    !email.endsWith('.')
  );
};

  // Function to navigate to the homepage (or dashboard after login/signup)
  const homePageRedirect = () => {
    window.location.href = "http://localhost:5173/"; // Adjust as needed for your app's routing
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent default form submission

    setError(''); // Clear previous errors

    const { email, password, confirmPassword } = form;

    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }

    if (!validateEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (isSignUp) {
      if (!confirmPassword) {
        setError('Please confirm your password.');
        return;
      }
      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
      alert('Signup successful!');
    } else {
      alert('Login successful!');
    }

    // Redirect after successful login/signup (in a real app, this would be after API success)
    homePageRedirect();
  };

  return (
    <div className={Styles.loginContainer}>
      <div className={Styles.loginBox}>
        <h1 className={Styles.restaurantTitle}>Daily's Bite</h1>
        <p className={Styles.restaurantSubtitle}>A Home Taste</p>

        <form onSubmit={handleSubmit} className={Styles.loginForm}>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />

          {isSignUp && ( // Conditionally render confirm password for signup
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={form.confirmPassword}
              onChange={handleChange}
              required
            />
          )}

          {error && <div className={Styles.errorMessage}>{error}</div>}

          <button type="submit">
            {isSignUp ? 'Sign Up' : 'Login'}
          </button>
        </form>

        <div className={Styles.toggleForm}>
          {isSignUp ? (
            <p>Already have an account? <span onClick={() => setIsSignUp(false)}>Login here.</span></p>
          ) : (
            <p>Don't have an account? <span onClick={() => setIsSignUp(true)}>Sign Up here.</span></p>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginPage;