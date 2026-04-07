import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Contact from "./pages/Contact";

function App() {
  const [cart, setCart] = useState([]);

  return (
    <BrowserRouter>
  <Navbar />

  <Routes>
    <Route path="/" element={
      <div style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836')",
        backgroundSize: "cover",
        minHeight: "100vh"
      }}>
        <Home setCart={setCart} cart={cart} />
      </div>
    } />

    <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />

    <Route path="/contact" element={<Contact />} />
  </Routes>
</BrowserRouter>
  );
}

export default App;