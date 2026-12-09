import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useNavigate } from "react-router-dom";
import api from "../axios/api";

export const AuthContext = createContext(null);

function decodeTokenUser(token) {
  try {
    if (token && token.includes(".")) {
      const payload = JSON.parse(atob(token.split(".")[1]));
      if (payload?.email) {
        return {
          name: payload.name || payload.email.split("@")[0],
          email: payload.email,
          role: payload.role || "farmer",
        };
      }
    }
  } catch {
    // ignore malformed token
  }
  return null;
}

function readStoredAuth() {
  const token = localStorage.getItem("token");
  let user = null;

  try {
    const raw = localStorage.getItem("user");
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && (parsed.name || parsed.email)) {
        user = {
          ...parsed,
          role: parsed.role || "farmer",
        };
      }
    }
  } catch {
    // ignore malformed storage
  }

  if (!user && token) {
    user = decodeTokenUser(token);
  }

  const isAuthenticated = Boolean(
    user && (user.role === "admin" ? true : token)
  );

  return {
    user: isAuthenticated ? user : null,
    token: isAuthenticated ? token : null,
    isAuthenticated,
  };
}

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const [auth, setAuth] = useState(() => readStoredAuth());
  const [loading, setLoading] = useState(() => !localStorage.getItem("token"));
  const sessionVersionRef = useRef(0);

  // Verify admin cookie session with GET /api/auth/admin/me when no farmer token is active
  useEffect(() => {
    if (localStorage.getItem("token")) {
      setLoading(false);
      return;
    }

    let cancelled = false;
    const requestVersion = sessionVersionRef.current;

    async function verifyAdminSession() {
      try {
        const res = await api.get("/admin/me");
        if (cancelled || requestVersion !== sessionVersionRef.current) return;

        if (res.data?.success && res.data?.admin) {
          const adminUser = {
            ...res.data.admin,
            role: "admin",
          };
          localStorage.setItem("user", JSON.stringify(adminUser));
          setAuth({
            user: adminUser,
            token: null,
            isAuthenticated: true,
          });
        }
      } catch {
        if (cancelled || requestVersion !== sessionVersionRef.current) return;
        // Clear stale cached admin user if the httpOnly adminToken cookie is missing or expired
        localStorage.removeItem("user");
        setAuth({
          user: null,
          token: null,
          isAuthenticated: false,
        });
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    verifyAdminSession();

    return () => {
      cancelled = true;
    };
  }, []);

  const loginSession = useCallback(({ user, token = null }) => {
    if (!user) return;
    sessionVersionRef.current += 1;

    const normalizedUser = {
      ...user,
      role: user.role || "farmer",
    };

    if (token) {
      localStorage.setItem("token", token);
    } else {
      localStorage.removeItem("token");
    }

    localStorage.setItem("user", JSON.stringify(normalizedUser));

    setAuth({
      user: normalizedUser,
      token,
      isAuthenticated: true,
    });
    setLoading(false);
  }, []);

  const login = useCallback(
    (tokenOrSession, userArg = null) => {
      if (typeof tokenOrSession === "string") {
        const user = userArg || decodeTokenUser(tokenOrSession);
        loginSession({ user, token: tokenOrSession });
        navigate(user?.role === "admin" ? "/admin/dashboard" : "/", {
          replace: true,
        });
        return;
      }
      if (tokenOrSession && typeof tokenOrSession === "object") {
        loginSession(tokenOrSession);
      }
    },
    [loginSession, navigate]
  );

  const logout = useCallback(async () => {
    sessionVersionRef.current += 1;
    if (auth.user?.role === "admin") {
      try {
        await api.post("/logoutAdmin");
      } catch {
        // Proceed with client logout even if server cookie clear fails
      }
    }

    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setAuth({
      user: null,
      token: null,
      isAuthenticated: false,
    });
    navigate("/login", { replace: true });
  }, [auth.user?.role, navigate]);

  const value = useMemo(
    () => ({
      user: auth.user,
      token: auth.token,
      isAuthenticated: auth.isAuthenticated,
      isAdmin: auth.user?.role === "admin",
      loading,
      loginSession,
      login,
      logout,
    }),
    [auth, loading, loginSession, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
};
