import React, { useEffect, useState } from 'react'
import '@fortawesome/fontawesome-free'
import { FaFacebookF, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import Styles from './Footer.module.css'
const Footer = () => {
    const [contact, setContact]=useState([]);
    useEffect(()=>{
        fetch("https://6854d0056a6ef0ed66302b2e.mockapi.io/card/Contact") //https://sheetdb.io/api/v1/79ds210a8f4a5
        .then((res)=>res.json())
        .then((data)=>{ console.log("Data:",data); setContact(data)})
        .catch((err)=> console.error("Failed to Load",err))

    },[]);
  return (<>
    <div className={Styles.main}>
        <div className={Styles.left}>
            <h1>Contact Us</h1>
            {contact.map((item, index)=>(
             <div  className={Styles.contact} key={index} >
              <p><strong>Location: &nbsp; </strong><a href={item.location} target='_blank' rel="noopener noreferrer"> Open in Map</a> </p>
              <p><strong>E-mail: &nbsp;</strong>{item.email} </p>
              <p><strong>Phone: &nbsp;</strong>{item.phone} </p>
               </div>
             
            ))}
            
            
        </div>
        <div className={Styles.mid}>
          <h1>Daily Bites</h1>
          <p>From our kitchen to your table, Daily Bites brings the love of homemade food into your everyday routine.</p>
          
        </div>
        <div className={Styles.right}>
          <h1>OPENING HOURS</h1>
          <p><strong>Everyday:</strong> <span className={Styles.hours}>9:00AM to 10:00PM</span></p>

          <div className={Styles.icons}>
            <a href='https://www.facebook.com' target='_blank'>
              <FaFacebookF />
            </a>
            <a href='https://www.instagram.com' target='_blank'>
              <FaInstagram />
            </a>
            <a href='https://www.linkedin.com' target='_blank'>
              <FaLinkedinIn />
            </a>
          </div>
        </div>

    </div>
    <div className={Styles.bottom}>
      <p>© 2025 All Rights Reserved By Daily Bites</p>
    </div>
    </>
  )
}

export default Footer;