/* ============================================
   Be Ready - API Client Utility
   Base URL: Railway Production Server
   ============================================ */

"use strict";

const API = (() => {
  const BASE_URL =
    "https://smart-system-attendance-production-d4bd.up.railway.app";

  /* ---- Token Helpers ---- */
  const getToken = () => localStorage.getItem("authToken");
  const setToken = (t) => localStorage.setItem("authToken", t);
  const removeToken = () => localStorage.removeItem("authToken");

  const setUser = (u) => localStorage.setItem("currentUser", JSON.stringify(u));
  const getUser = () => {
    try {
      return JSON.parse(localStorage.getItem("currentUser") || "null");
    } catch {
      return null;
    }
  };
  const removeUser = () => localStorage.removeItem("currentUser");

  /* ---- Auth Headers ---- */
  const authHeaders = () => {
    const h = { "Content-Type": "application/json" };
    const t = getToken();
    if (t) h["Authorization"] = `Bearer ${t}`;
    return h;
  };

  /* ---- Core Request ---- */
  const request = async (endpoint, method = "GET", body = null) => {
    const options = { method, headers: authHeaders() };
    if (body) options.body = JSON.stringify(body);

    try {
      const res = await fetch(`${BASE_URL}${endpoint}`, options);

      // Session expired → redirect to login
      if (res.status === 401) {
        removeToken();
        removeUser();
        if (!window.location.pathname.endsWith("login.html")) {
          window.location.href = "login.html";
        }
        throw new Error("unauthorized");
      }

      // Parse JSON if available
      let data;
      const ct = res.headers.get("content-type") || "";
      if (ct.includes("application/json")) {
        data = await res.json();
      } else {
        data = { message: await res.text() };
      }

      if (!res.ok) {
        throw new Error(data.message || `خطأ ${res.status}`);
      }

      return data;
    } catch (err) {
      if (err.message === "unauthorized") throw err;
      if (err.name === "TypeError") {
        // Network error
        throw new Error("تعذّر الاتصال بالسيرفر. تحقق من اتصالك بالإنترنت.");
      }
      throw err;
    }
  };

  /* ============================================
     AUTH
  ============================================ */
  const auth = {
    /** POST /api/auth/login */
    login: async (email, password) => {
      const data = await request("/api/auth/login", "POST", {
        email,
        password,
      });
      if (data.token) setToken(data.token);
      if (data.user) setUser(data.user);
      return data;
    },

    /** POST /api/auth/signup */
    signup: async (name, email, password, role = "employee") => {
      const data = await request("/api/auth/signup", "POST", {
        name,
        email,
        password,
        role,
      });
      if (data.token) setToken(data.token);
      if (data.user) setUser(data.user);
      return data;
    },

    /** POST /api/auth/logout */
    logout: async () => {
      try {
        await request("/api/auth/logout", "POST");
      } catch {
        // Even if server error, clear local session
      } finally {
        removeToken();
        removeUser();
        window.location.href = "login.html";
      }
    },

    /** POST /api/auth/forgot-password */
    forgotPassword: async (email) => {
      return request("/api/auth/forgot-password", "POST", { email });
    },

    /** POST /api/auth/reset-password */
    resetPassword: async (email, otp, newPassword) => {
      return request("/api/auth/reset-password", "POST", {
        email,
        otp,
        newPassword,
      });
    },

    isLoggedIn: () => !!getToken(),
    getUser,
    getToken,
  };

  /* ============================================
     ADMIN — EMPLOYEES
  ============================================ */
  const employees = {
    /** GET /api/admin/employees */
    getAll: () => request("/api/admin/employees"),

    /** POST /api/admin/employees */
    add: (name, email, password, role) =>
      request("/api/admin/employees", "POST", { name, email, password, role }),

    /** PUT /api/admin/employees/:id */
    update: (id, data) => request(`/api/admin/employees/${id}`, "PUT", data),

    /** PUT /api/admin/employees/:id/ban */
    ban: (id) => request(`/api/admin/employees/${id}/ban`, "PUT"),

    /** PUT /api/admin/employees/:id/unban */
    unban: (id) => request(`/api/admin/employees/${id}/unban`, "PUT"),

    /** DELETE /api/admin/employees/:id */
    delete: (id) => request(`/api/admin/employees/${id}`, "DELETE"),
  };

  /* ============================================
     ADMIN — NOTIFICATIONS
  ============================================ */
  const notifications = {
    /** POST /api/admin/notify/employee */
    sendToEmployee: (employeeId, subject, message) =>
      request("/api/admin/notify/employee", "POST", {
        employeeId,
        subject,
        message,
      }),

    /** POST /api/admin/notify/all */
    sendToAll: (subject, message) =>
      request("/api/admin/notify/all", "POST", { subject, message }),
  };

  /* ============================================
     AUTH GUARD — call on protected pages
  ============================================ */
  const requireAuth = () => {
    if (!getToken()) {
      window.location.href = "login.html";
      return false;
    }
    return true;
  };

  return { auth, employees, notifications, requireAuth };
})();
