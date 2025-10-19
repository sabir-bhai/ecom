import Header from "./Component/Header/Header";
import Home from "./Component/Home/Home";
import Cart from "./Component/Cart/Cart";
import Product from "./Component/Products/Product";
import Wishlist from "./Component/Wishlists/Wishlist";
import Login from "./Component/Login/Login";
import Notfound from "./Component/NotFound/Notfound";
import { Routes, Route } from "react-router-dom";
import React from "react";
import Aboutus from "./Component/AboutUs/Aboutus";
import { useState } from "react";
import SingleProduct from "./Component/SingleProduct/SingleProduct";
import Footer from "./Component/Footer/Footer";
import { Provider } from "react-redux";
import { store } from "./redux/store";

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  return (
    <Provider store={store}>
      <Header onSearch={setSearchQuery} />

      <Routes>
        <Route path="/" element={<Home searchQuery={searchQuery} />} />
        <Route path="/Products" element={<Product />} />
        <Route path="/product/:id" element={<SingleProduct />} />
        <Route path="/Cart" element={<Cart />} />
        <Route path="/Wishlist" element={<Wishlist />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Aboutus" element={<Aboutus />} />
        <Route path="*" element={<Notfound />} />
      </Routes>
      <Footer />
    </Provider>
  );
}
export default App;
