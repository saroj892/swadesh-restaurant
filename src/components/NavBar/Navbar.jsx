import React, { useState } from "react";
import Styles from "./Navbar.module.css";
import { getImageUrl } from "../../utils";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../Cart/CartContext";

const Navbar = () => {
  const [menuOpen, setMenuOpen]=useState(false);
  const { cartItems } = useCart(); // access global cart
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  return (
    <nav>
      <div className={Styles.TopRow}>
      <div className={Styles.Logo}>
        <img
          className={Styles.Logoimg}
          src={getImageUrl("/Logo.png")}
          alt="Logo"
        />
      </div>
      <div className={Styles.hamburger} onClick={() => setMenuOpen(!menuOpen)}>
        <div className={Styles.bar}></div>
        <div className={Styles.bar}></div>
        <div className={Styles.bar}></div>
      </div>
      </div>
      <div className={`${Styles.Links} ${menuOpen ? Styles.showMenu:""}`}>
       
        <Link className={Styles.link} to="/">
          Home
        </Link>
        <Link className={Styles.link} to="/menu">
          Menu
        </Link>
        <Link className={Styles.link} to="/about">
          About
        </Link>
        <Link className={Styles.link} to="/booking">
          Book Table
        </Link>
        <Link className={Styles.link} to="/feedback">
          Feedback
        </Link>
        <Link className={Styles.link} to="/gallery">
          Gallery
        </Link>
      

<div className={Styles.empty}></div>



      <div className={Styles.Order}>
        <Link to="/login">
          <img
            className={Styles.icons}
            src={getImageUrl("/user.png")}
            alt="User"
          />
        </Link>

        <Link to="/cart" className={Styles.cartLink}>
          <img
            className={Styles.icons}
            src={getImageUrl("/cart.png")}
            alt="Cart"
          />
          {cartItems.length > 0 && (
            <span className={Styles.cartBadge}>{cartItems.length}</span>
          )}
        </Link>

        <img
          className={Styles.icons}
          src={getImageUrl("/search.png")}
          alt="Search"
          onClick={() => setShowSearch(!showSearch)}
          style={{ cursor: "pointer" }}
        />

        {showSearch && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (searchQuery.trim() !== "") {
                navigate(`/menu?search=${searchQuery}`);
                setSearchQuery("");
                setShowSearch(false);
              }
            }}
          >
            <input
              className={Styles.searchbox}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search menu"
            />
          </form>
        )}

        <button onClick={() => navigate("/cart")} className={Styles.button}>
          Order Now
        </button>
      </div>
      </div>
      
    </nav>
  );
};

export default Navbar;
