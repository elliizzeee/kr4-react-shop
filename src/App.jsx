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
import Product from './pages/Product';
import Favorites from './pages/Favorites';
import Profile from './pages/Profile';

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
        <Route path="/product-:slug" element={<Product />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <Footer />
      <ScrollTopButton />
      <ChatWidget />
    </>
  );
}