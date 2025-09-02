import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import Navbar from "./components/NavBar/Navbar.jsx";
import App from './App.jsx'
import { CartProvider } from './components/Cart/CartContext.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CartProvider>
    <App />
    </CartProvider>
  </StrictMode>,
)