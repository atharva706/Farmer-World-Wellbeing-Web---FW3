import React, { useEffect, useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import { useLocation, useNavigate } from "react-router-dom";

function Layout({ children }) {

    const navigate = useNavigate();
    const location = useLocation();
    const [isAuthenticated, setIsAuthenticated] = useState(
        () => Boolean(localStorage.getItem("token"))
    );

    useEffect(() => {
        setIsAuthenticated(Boolean(localStorage.getItem("token")));
    }, [location.pathname]);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setIsAuthenticated(false);
        navigate("/signup", { replace: true });
    };

    return (
        <div className="flex min-h-screen flex-col bg-trust-canvas text-[#0F1F33]">
            <Header isAuthenticated={isAuthenticated} onLogout={handleLogout} />

            <main className="flex-1">{children}</main>

            <Footer />
        </div>
    );
}

export default Layout;