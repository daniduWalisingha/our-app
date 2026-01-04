import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import SearchPage from "./pages/SearchPage";
import PropertyPage from "./pages/PropertyPage";
import PropertyDeatailsPage from "./pages/PropertyDetailsPage";
import Footer from "./components/Footer";
import BuyPage from "./pages/BuyPage";
import SellPage from "./pages/SellPage";
import Navbar from "./components/Navbar";
import ContactPage from "./pages/ContactPage";


import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
    <Navbar/>
      <div className="app-container">
        <main className="main-content">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/Details" element={<PropertyDeatailsPage />} />
            <Route path="/property/:id" element={<PropertyPage />} />
            <Route path="/buy" element={<BuyPage />} />
            <Route path="/sell" element={<SellPage />} />
            <Route path="/contact" element={<ContactPage />} />


          </Routes>
        </main>

      </div>
      <Footer />
    </BrowserRouter>
  );
}
