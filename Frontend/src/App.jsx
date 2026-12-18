import React, { useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";


import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import SoilTesting from "./Pages/SoilTesting";
import GovAssistance from "./Pages/GovAssistance";
import FarmerAssistanceDashboard from "./Pages/FarmerAssistanceDashboard";
import MyMarket from "./Pages/MyMarket";
import TechSupport from "./Pages/TechSupport";

import Signup from "./Pages/Signup";
import Login from "./Pages/Login";
import AdminDashboard from "./Pages/AdminDashboard";
import ProtectedRoute from "./Components/ProtectedRoute";

function ScrollToTop() {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return null;
}

const App = () => {
    return (
        <>
            <ScrollToTop />

            <Routes>

                {/* Public Route */}
                <Route path="/signup" element={<Signup />} />
                <Route path="/login" element={<Login />} />
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />

                {/* Protected Routes (Farmer & Admin) */}
                <Route element={<ProtectedRoute allowedRoles={["farmer", "admin"]} />}>

                    <Route path="/soil-testing" element={<SoilTesting />} />
                    <Route path="/gov-assistance" element={<GovAssistance />} />

                    <Route
                        path="/assistance-dashboard"
                        element={<FarmerAssistanceDashboard />}
                    />

                    <Route path="/my-market" element={<MyMarket />} />
                    <Route path="/market-commitee" element={<Navigate to="/my-market" replace />} />
                    <Route path="/tech-support" element={<TechSupport />} />
                </Route>

                {/* Admin-Only Routes */}
                <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
                    <Route path="/admin/dashboard" element={<AdminDashboard />} />
                </Route>

                <Route path="*" element={<Navigate to="/" replace />} />

            </Routes>
        </>
    );
};

export default App;