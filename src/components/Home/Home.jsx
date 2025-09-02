import React from "react";
import Styles from "./Home.module.css"
import { getImageUrl } from "../../utils";
import Card from "./Card";
import SpecialCard from "./SpecialCard";
import { useNavigate } from "react-router-dom";

const Home = () => {
    const navigate = useNavigate();
  return (
    <>
    <div className={Styles.main}>
      <img className={Styles.background} src={getImageUrl('/HomeBackground.png')} />
      <div className={Styles.text}>
        <h1 className={Styles.title}>Today's Special</h1>
        <p>
          Craving something extra delicious? Try our chef’s special picks of the
          day — hot, fresh, and full of flavor! Available for a limited time,
          only at Daily’s Bite.
        </p>
        <br />
        <button onClick={() => navigate("/menu")} className={Styles.button}>
          Order Now
        </button>
      </div>
    </div>
    <div className={Styles.card}>
      <SpecialCard/>
    </div>
    </>
    
  );
};

export default Home;
