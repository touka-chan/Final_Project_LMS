// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import HomePage from "./pages/HomePage";
import LoansPage from "./pages/LoansPage";
import PaymentPage from "./pages/PaymentPage";
import LoansTypesPage from "./pages/LoansTypesPage";
//import AdminPage from "./pages/admin/AdminPage";
import UsersProfilePage from "./pages/UsersProfilePage";
import VerificationPage from "./pages/VerificationPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/my-loans" element={<LoansPage />} />
        <Route path="/my-payments" element={<PaymentPage />} />
        <Route path="/loan-types" element={<LoansTypesPage />} />
        {/* <Route path="/admin" element={<AdminPage />} /> */}
        <Route path="/profile" element={<UsersProfilePage />} />
        <Route path="/verify" element={<VerificationPage />} />
      </Routes>
    </Router>
  );
}

export default App;