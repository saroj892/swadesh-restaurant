import '@fontsource/dm-sans'
import '@fontsource/merienda'
import { useState , useEffect } from 'react'
import Navbar from "./components/NavBar/Navbar"
import Home from "./components/Home/Home"
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Menu from "./components/Menu/Menu";
import Footer from "./components/Footer/Footer";

import CartProduct from './components/Cart/CartProduct';
import Order from './components/Order/Order';
import Payment from './components/Payment/Payment'

import LoginPage from "./components/Login/Login.jsx";
import About from "./components/About/About.jsx";
import Book from "./components/Booktables/book.jsx";
import Feedback from "./components/Feedback/Feedback.jsx";
import Gallery from "./components/Gallery/Gallery.jsx";
import Slider from 'react-slick'; 
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';


function App() {
const [items, Items] = useState(() => {
    const stored = localStorage.getItem("cartItems");
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(items));
  }, [items]);
  return (
    <>
    
    <Router>
      <Navbar/>
      <Routes>
        <Route path="login" element={<LoginPage/>}/>
        <Route path="booking" element={<Book/>}/>
        <Route path="/" element={<Home />} /> 
        <Route path="/menu" element={<Menu />} /> 

        <Route path='/cart' element={< CartProduct/>}/> 
        <Route path='/order' element={<Order/>}/>
        <Route path="/payment" element={<Payment />} />     

        <Route path="/about" element={<About />} />
           <Route path="/feedback" element={<Feedback />} />
           <Route path="/gallery" element={<Gallery />} />
      </Routes>
      <Footer/>
    </Router>

    </>
  )
}

export default App
