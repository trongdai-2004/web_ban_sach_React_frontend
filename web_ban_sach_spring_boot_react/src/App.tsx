import React, { useState } from 'react';
import './App.css';
import Navbar from './layouts/header-footer/Navbar';
import Footer from './layouts/header-footer/Footer';
import HomePage from './layouts/homepage/Homepage';
import { getAllBooks } from './api/BookAPI';
import ListProduct from './layouts/product/ListProduct';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import About from './layouts/about/About';
import ProductDetails from './layouts/product/productDetails';
import RegisterUser from './layouts/User/RegisterUser';

function App() {
  const  [searchKeywords, setsearchKeywords] = useState('');


  return (
    <div>
      <BrowserRouter>
        <Navbar searchKeywords = {searchKeywords} setsearchKeywords = {setsearchKeywords}/>
        <Routes>
            <Route path="/"  element = {<HomePage searchKeywords = {searchKeywords} />} />
            <Route path="/:categoryId"  element = {<HomePage searchKeywords = {searchKeywords} />} />
            <Route path="/about"  element = {<About />} />
            
            <Route path="/book/:bookId"  element = {<ProductDetails/>} />

            <Route path="/register"  element = {<RegisterUser />} />

            
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>

  
  );
}

export default App;
