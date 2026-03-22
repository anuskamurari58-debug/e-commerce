import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomeScreen from './HomeScreen.jsx';
import Product from './ProductPage.jsx';
import Cart from './CartPage.jsx';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomeScreen />} />
        <Route path="/product/:id" element={<Product />}></Route>
        <Route path="/cart" element={<Cart />}></Route>
        {/* <Route path="/about" element={<About />} /> */}
      </Routes>
    </BrowserRouter>
  )
}

export default App
