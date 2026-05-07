const resolveApiBaseUrl = () => {
  const configuredUrl = import.meta.env.VITE_API_URL?.trim();

  if (!configuredUrl) {
    return "";
  }

  if (configuredUrl.startsWith("/")) {
    return configuredUrl.replace(/\/$/, "");
  }

  if (typeof window === "undefined") {
    return configuredUrl.replace(/\/$/, "");
  }

  try {
    return new URL(configuredUrl).toString().replace(/\/$/, "");
  } catch {
    return configuredUrl.replace(/\/$/, "");
  }
};

const API_BASE_URL = resolveApiBaseUrl();

const getStoredAuth = () => {
  try {
    const rawAuth = JSON.parse(localStorage.getItem("tracerAuth") || "null");

    if (!rawAuth) {
      return null;
    }

    if (rawAuth.user && rawAuth.token) {
      return rawAuth;
    }

    if (rawAuth.token && rawAuth.email) {
      return {
        user: {
          _id: rawAuth._id,
          name: rawAuth.name,
          email: rawAuth.email,
        },
        token: rawAuth.token,
      };
    }

    return null;
  } catch {
    return null;
  }
};

export const getAuth = () => getStoredAuth();

export const setAuth = (authData) => {
  localStorage.setItem("tracerAuth", JSON.stringify(authData));
};

export const clearAuth = () => {
  localStorage.removeItem("tracerAuth");
};

export const apiRequest = async (endpoint, options = {}) => {
  const auth = getStoredAuth();
  const headers = new Headers(options.headers || {});

  headers.set("Content-Type", "application/json");

  if (auth?.token) {
    headers.set("Authorization", `Bearer ${auth.token}`);
  }

  let response;

  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });
  } catch (error) {
    const targetLabel = API_BASE_URL || "the local dev proxy";

    throw new Error(`Unable to reach ${targetLabel}.`, {
      cause: error,
    });
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Request failed");
  }

  return data;
};

export default API_BASE_URL;
