
import React, {useState,useEffect} from 'react'
import Card from "./Card";
import Styles from './SpecialCard.module.css';

const SpecialCard = () => {
    const [special, setSpecial] = useState([]);
      useEffect(()=>{
 
        fetch("https://6854d0056a6ef0ed66302b2e.mockapi.io/card/Card") 

        .then((res)=> res.json())
        .then((data)=>{ console.log("Special data:",data); 
            setSpecial(data.slice(0,2));})
        .catch((err)=> console.error("Failed to fetch ",err));
      },[]);
  return (
    <div className={Styles.cardWrapper}>  
      {special.map((item, index)=>(
        <Card
        key={index}
        id={item.id}
        day={item.day}
        title={item.title}
        description={item.description}
        image={item.image}
        price={item.price}/>
      ))}
      </div>
  )
}

export default SpecialCard;