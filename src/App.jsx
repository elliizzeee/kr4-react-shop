import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollTopButton from './components/ScrollTopButton';
import ChatWidget from './components/ChatWidget';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import About from './pages/About';
import Contacts from './pages/Contacts';
import Cart from './pages/Cart';
import Favorites from './pages/Favorites';
import Profile from './pages/Profile';

import ProductTop from './pages/products/ProductTop';
import ProductSkirt from './pages/products/ProductSkirt';
import ProductJeans from './pages/products/ProductJeans';
import ProductShorts from './pages/products/ProductShorts';
import ProductSocks from './pages/products/ProductSocks';
import ProductShirt from './pages/products/ProductShirt';
import ProductLongsleeve from './pages/products/ProductLongsleeve';
import ProductCardigan from './pages/products/ProductCardigan';
import ProductTshirt from './pages/products/ProductTshirt';

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/catalog" element={<Catalog />} />
        <Route path="/about" element={<About />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/profile" element={<Profile />} />

        <Route path="/product-top" element={<ProductTop />} />
        <Route path="/product-skirt" element={<ProductSkirt />} />
        <Route path="/product-jeans" element={<ProductJeans />} />
        <Route path="/product-shorts" element={<ProductShorts />} />
        <Route path="/product-socks" element={<ProductSocks />} />
        <Route path="/product-shirt" element={<ProductShirt />} />
        <Route path="/product-longsleeve" element={<ProductLongsleeve />} />
        <Route path="/product-cardigan" element={<ProductCardigan />} />
        <Route path="/product-tshirt" element={<ProductTshirt />} />

        <Route path="*" element={<Home />} />
      </Routes>
      <Footer />
      <ScrollTopButton />
      <ChatWidget />
    </>
  );
}