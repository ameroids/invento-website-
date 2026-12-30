import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import SplashScreen from './components/SplashScreen'
import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetails from './pages/ProductDetails'
import CartPage from './pages/Cart'
import KnowledgeCenter from './pages/KnowledgeCenter'
import DistributionNetwork from './pages/DistributionNetwork'
import { About, Manufacturing, Contact, PrivacyPolicy } from './pages/Info'
export default function App() {
  return <><SplashScreen /><Layout><Routes>
    <Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/>
    <Route path="/products" element={<Products/>}/><Route path="/products/:slug" element={<ProductDetails/>}/>
    <Route path="/manufacturing" element={<Manufacturing/>}/>
    <Route path="/knowledge-center" element={<KnowledgeCenter/>}/>
    <Route path="/distribution-network" element={<DistributionNetwork/>}/>
    <Route path="/contact" element={<Contact/>}/><Route path="/cart" element={<CartPage/>}/>
    <Route path="/privacy-policy" element={<PrivacyPolicy/>}/>
    <Route path="*" element={<Navigate to="/" replace/>}/>
  </Routes></Layout></>
}
