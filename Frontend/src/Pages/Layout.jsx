import React, { useEffect, useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import { useLocation, useNavigate } from "react-router-dom";

function readStoredUser() {
    try {
        const raw = localStorage.getItem("user");
        if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && (parsed.name || parsed.email)) {
                return parsed;
            }
        }
    } catch {
        // ignore malformed storage
    }

    try {
        const token = localStorage.getItem("token");
        if (token && token.includes(".")) {
            const payload = JSON.parse(atob(token.split(".")[1]));
            if (payload?.email) {
                return {
                    name: payload.name || payload.email.split("@")[0],
                    email: payload.email,
                    role: payload.role,
                };
            }
        }
    } catch {
        // ignore malformed token
    }

    return null;
}

function Layout({ children }) {

    const navigate = useNavigate();
    const location = useLocation();
    const [isAuthenticated, setIsAuthenticated] = useState(
        () => Boolean(localStorage.getItem("token"))
    );
    const [user, setUser] = useState(() => readStoredUser());

    useEffect(() => {
        setIsAuthenticated(Boolean(localStorage.getItem("token")));
        setUser(readStoredUser());
    }, [location.pathname]);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setIsAuthenticated(false);
        setUser(null);
        navigate("/signup", { replace: true });
    };

    return (
        <div className="flex min-h-screen flex-col bg-trust-canvas text-[#0F1F33]">
            <Header isAuthenticated={isAuthenticated} user={user} onLogout={handleLogout} />

            <main className="flex-1">{children}</main>

            <Footer />
        </div>
    );
}

export default Layout;