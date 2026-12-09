import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import { useAuth } from "../context/AuthContext";

function Layout({ children }) {
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <div className="flex min-h-screen flex-col bg-trust-canvas text-[#18241D]">
      <Header
        isAuthenticated={isAuthenticated}
        user={user}
        onLogout={logout}
      />

      <main className="flex-1">{children}</main>

      <Footer />
    </div>
  );
}

export default Layout;
