
import React, { useState, useEffect } from "react";
import styles from "./Menu.module.css";
import { v4 as uuidv4 } from "uuid";
import { useLocation } from "react-router-dom";
import { useCart } from "../Cart/CartContext";


export default function Menu() {
  const location =useLocation();
  const searchParams = new URLSearchParams(location.search);
  const searchTerm = searchParams.get("search")|| "";
  const [foodItems, setFoodItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);
  const [sortOrder, setSortOrder] = useState("price-asc");

  useEffect(() => {
    const fetchFoodItems = async () => {
      try {
        const res = await fetch(
          "https://6854d0056a6ef0ed66302b2e.mockapi.io/card/Card"
        );

        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }

        const data = await res.json();
        setFoodItems(data);
      } catch (err) {
        console.error("Error fetching items:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchFoodItems();
  }, []);
  useEffect(()=>{
    const params =new URLSearchParams(location.search);
    const itemId= params.get("itemId");
    if(itemId){
      const scrollToItem=()=>{
        const element = document.getElementById(itemId);
        if (element){
          element.scrollIntoView({behavior:"smooth",block:"start"});
          
        }
      }
      setTimeout(scrollToItem, 100);
    }
  },[location.search,foodItems]);
  const {cartItems,setCartItems}=useCart();
  const handleAddToCart = (item) => {
    const alreadyInCart = cartItems.find(
      (i) => i.id === item.id && i.title === item.title
    );

    if (alreadyInCart) {
      setCartItems((prevItems) =>
        prevItems.map((i) =>
          i.id === item.id && i.title === item.title
            ? { ...i, qty: i.qty + 1 }
            : i
        )
      );
    } else {
      setCartItems((prevItems) => [
        ...prevItems,
        { ...item, cartId: uuidv4(), qty: 1 },
      ]);
    }
  };

  if (loading) return <p style={{ textAlign: "center" }}>Loading menu items...</p>;
  if (error)
    return <p style={{ textAlign: "center", color: "red" }}>Error: {error}</p>;

  const sortedItems = [...foodItems].sort((a, b) => {
    const priceA = Number((a.price || "").toString().replace(/[^0-9.]/g, ""));
    const priceB = Number((b.price || "").toString().replace(/[^0-9.]/g, ""));
    const titleA = (a.title || "").toString();
    const titleB = (b.title || "").toString();

    switch (sortOrder) {
      case "price-asc":
        return priceA - priceB;
      case "price-desc":
        return priceB - priceA;
      case "title-asc":
        return titleA.localeCompare(titleB);
      case "title-desc":
        return titleB.localeCompare(titleA);
      default:
        return 0;
    }
  });

  const filteredItems = sortedItems.filter((item) =>
    (item.title || "").toLowerCase().includes(searchTerm.toLowerCase())
  );

  const categories = ["veg", "non-veg", "sweet", "drinks"];
  const groupedItems = categories.reduce((acc, category) => {
    acc[category] = filteredItems.filter((item) => item.category === category);
    return acc;
  }, {});

  return (
    <>
      <div className={styles.sortContainer}>
        <label htmlFor="sort" className={styles.sortLabel}>
          Sort by:
        </label>
        <select
          id="sort"
          className={styles.sortSelect}
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="title-asc">Title: A to Z</option>
          <option value="title-desc">Title: Z to A</option>
        </select>
      </div>

      {categories.map((category) => (
        <section key={category}>
          <h2 style={{ textTransform: "capitalize", margin: "1.5rem 0 0.5rem" }}>
            {category === "non-veg"
              ? "Non-Veg"
              : category === "sweet"
              ? "Sweets"
              : category.charAt(0).toUpperCase() + category.slice(1)}
          </h2>

          {groupedItems[category].length === 0 ? (
            <p style={{ marginLeft: "1rem" }}>No items available.</p>
          ) : (
            <div className={styles.menuContainer}>
              {groupedItems[category].map((item, index) => (
                <div
                id={item.id}
                  className={styles.menuCard}
                  key={`${item.id}-${category}-${index}`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className={styles.menuImage}
                    onClick={() => setPreviewImage(item.image)}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "https://picsum.photos/150";
                    }}
                  />
                  <div className={styles.menuText}>
                    <h3>{item.title}</h3>
                    <p>{item.price}</p>
                    <p style={{ fontSize: "0.9rem", color: "#555" }}>
                      {item.description}
                    </p>
                    <button
                      className={styles.menuButton}
                      onClick={() => handleAddToCart(item)}
                    >
                      Add to Cart 🛒
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      ))}

      {previewImage && (
        <div className={styles.imageModal} onClick={() => setPreviewImage(null)}>
          <img src={previewImage} alt="Preview" className={styles.modalImage} />
        </div>
      )}
      </>
      );
      }



