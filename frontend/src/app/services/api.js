const BASE_URL = "http://localhost:8000";

export const api = {
  // === PUBLIC ===
  getCiri: async () => {
    const res = await fetch(`${BASE_URL}/api/ciri`);
    if (!res.ok) throw new Error("Gagal mengambil data ciri fisik");
    return res.json();
  },

  identifikasi: async (data) => {
    const res = await fetch(`${BASE_URL}/api/identifikasi`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Gagal memproses identifikasi");
    return res.json();
  },

  getUlar: async () => {
    const res = await fetch(`${BASE_URL}/api/ular`);
    if (!res.ok) throw new Error("Gagal mengambil data ular");
    return res.json();
  },

  getUlarDetail: async (kode) => {
    const res = await fetch(`${BASE_URL}/api/ular/${kode}`);
    if (!res.ok) throw new Error("Gagal mengambil detail ular");
    return res.json();
  },

  // === AUTH ===
  login: async (username, password) => {
    const res = await fetch(`${BASE_URL}/api/admin/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.detail || "Login gagal");
    }
    return res.json();
  },

  getAdminMe: async (token) => {
    const res = await fetch(`${BASE_URL}/api/admin/me`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error("Token tidak valid");
    return res.json();
  },

  getStatistik: async (token) => {
    const res = await fetch(`${BASE_URL}/api/admin/statistik`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error("Gagal mengambil statistik");
    return res.json();
  },

  // === CRUD ULAR (Admin) ===
  adminGetUlar: async (token) => {
    const res = await fetch(`${BASE_URL}/api/admin/ular`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error("Gagal mengambil data ular");
    return res.json();
  },
  
  adminCreateUlar: async (token, data) => {
    const res = await fetch(`${BASE_URL}/api/admin/ular`, {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}` 
      },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
        const err = await res.json();
        throw new Error(err.detail || "Gagal menambah data ular");
    }
    return res.json();
  },

  adminUpdateUlar: async (token, kode, data) => {
    const res = await fetch(`${BASE_URL}/api/admin/ular/${kode}`, {
      method: "PUT",
      headers: { 
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}` 
      },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
        const err = await res.json();
        throw new Error(err.detail || "Gagal mengubah data ular");
    }
    return res.json();
  },

  adminDeleteUlar: async (token, kode) => {
    const res = await fetch(`${BASE_URL}/api/admin/ular/${kode}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) {
        const err = await res.json();
        throw new Error(err.detail || "Gagal menghapus data ular");
    }
    return res.json();
  },

  // === CRUD CIRI (Admin) ===
  adminGetCiri: async (token) => {
    const res = await fetch(`${BASE_URL}/api/admin/ciri`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error("Gagal mengambil data ciri");
    return res.json();
  },

  adminCreateCiri: async (token, data) => {
    const res = await fetch(`${BASE_URL}/api/admin/ciri`, {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}` 
      },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
        const err = await res.json();
        throw new Error(err.detail || "Gagal menambah data ciri");
    }
    return res.json();
  },

  adminUpdateCiri: async (token, kode, data) => {
    const res = await fetch(`${BASE_URL}/api/admin/ciri/${kode}`, {
      method: "PUT",
      headers: { 
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}` 
      },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
        const err = await res.json();
        throw new Error(err.detail || "Gagal mengubah data ciri");
    }
    return res.json();
  },

  adminDeleteCiri: async (token, kode) => {
    const res = await fetch(`${BASE_URL}/api/admin/ciri/${kode}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) {
        const err = await res.json();
        throw new Error(err.detail || "Gagal menghapus data ciri");
    }
    return res.json();
  },

  // === CRUD BASIS PENGETAHUAN / RULES (Admin) ===
  adminGetRules: async (token) => {
    const res = await fetch(`${BASE_URL}/api/admin/rules`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error("Gagal mengambil data rules");
    return res.json();
  },

  adminCreateRule: async (token, data) => {
    const res = await fetch(`${BASE_URL}/api/admin/rules`, {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}` 
      },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
        const err = await res.json();
        throw new Error(err.detail || "Gagal menambah data rule");
    }
    return res.json();
  },

  adminUpdateRule: async (token, id, data) => {
    const res = await fetch(`${BASE_URL}/api/admin/rules/${id}`, {
      method: "PUT",
      headers: { 
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}` 
      },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
        const err = await res.json();
        throw new Error(err.detail || "Gagal mengubah data rule");
    }
    return res.json();
  },

  adminDeleteRule: async (token, id) => {
    const res = await fetch(`${BASE_URL}/api/admin/rules/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) {
        const err = await res.json();
        throw new Error(err.detail || "Gagal menghapus data rule");
    }
    return res.json();
  }
};
