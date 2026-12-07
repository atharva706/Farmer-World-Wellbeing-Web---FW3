import React, { useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";

import Home from "./Components/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import SoilTesting from "./Components/SoilTesting";
import GovAssistance from "./Components/GovAssistance";
import FarmerAssistanceDashboard from "./Components/FarmerAssistanceDashboard";
import MarketCommitee from "./Components/MarketCommitee";
import DealCommitee from "./Components/DealCommitee";
import TechSupport from "./Components/TechSupport";

import Signup from "./Pages/Signup";
import ProtectedRoute from "./Components/ProtectedRoute"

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

                {/* Protected Routes */}
                <Route element={<ProtectedRoute />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/soil-testing" element={<SoilTesting />} />
                    <Route path="/gov-assistance" element={<GovAssistance />} />

                    <Route
                        path="/assistance-dashboard"
                        element={<FarmerAssistanceDashboard />}
                    />

                    <Route path="/market-commitee" element={<MarketCommitee />} />
                    <Route path="/deal-commitee" element={<DealCommitee />} />
                    <Route path="/tech-support" element={<TechSupport />} />
                </Route>

                <Route path="*" element={<Navigate to="/" replace />} />

            </Routes>
        </>
    );
};

export default App;