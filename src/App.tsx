import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import ProductsPage from "./pages/ProductsPage.jsx";
import CheckoutPage from "./pages/CheckoutPage.jsx";
import AdminPage from "./pages/AdminPage.jsx";
import AdminOrders from "./pages/AdminOrders.jsx";
import UserOrders from "./pages/UserOrders.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<ProductsPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/AdminOrders" element={<AdminOrders />} />
        <Route path="/UserOrders" element={<UserOrders />} />



      </Routes>
      <Footer/>
      
    </BrowserRouter>
  );
}

export default App;
