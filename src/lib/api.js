function isLocalHost(hostname) {
  return (
    hostname === "localhost" ||
    hostname === "127.0.0.1" ||
    hostname === "::1" ||
    /^\d{1,3}(\.\d{1,3}){3}$/.test(hostname)
  );
}

function getApiBaseUrl() {
  const envApiUrl =
    process.env.NEXT_PUBLIC_API_URL ||
    process.env.NEXT_PUBLIC_API_BASE_URL ||
    process.env.API_BASE_URL;

  if (envApiUrl) {
    return envApiUrl.replace(/\/$/, "");
  }

  if (typeof window !== "undefined") {
    const { protocol, hostname, port } = window.location;

    if (isLocalHost(hostname) && port !== "3000") {
      return `${protocol}//${hostname}:3000/api`;
    }

    return `${window.location.origin}/api`;
  }

  return "http://127.0.0.1:3000/api";
}

function getAssetBaseUrl() {
  return getApiBaseUrl().replace(/\/api\/?$/, "");
}

async function handleResponse(res) {
  const contentType = res.headers.get("content-type") || "";
  const isJson = contentType.includes("application/json");
  const payload = isJson ? await res.json() : await res.text();

  if (!res.ok) {
    if (isJson) {
      throw new Error(payload?.message || "Co loi xay ra");
    }

    throw new Error(`Request failed: ${res.status} ${res.statusText}`);
  }

  return isJson ? payload?.data ?? payload : payload;
}

function buildApiUrl(path) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const base = getApiBaseUrl();

  if (base.endsWith("/api") && normalizedPath.startsWith("/api/")) {
    return `${base}${normalizedPath.slice(4)}`;
  }

  if (base.endsWith("/api") && normalizedPath === "/api") {
    return base;
  }

  return `${base}${normalizedPath}`;
}

export async function getJson(path, options = {}) {
  const res = await fetch(buildApiUrl(path), {
    method: "GET",
    ...options,
  });
  return handleResponse(res);
}

export async function postJson(path, body, options = {}) {
  const res = await fetch(buildApiUrl(path), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    body: JSON.stringify(body),
    ...options,
  });
  return handleResponse(res);
}

export function getImageUrl(path) {
  if (!path) return null;
  if (path.startsWith("http")) return path;
  const baseUrl = getAssetBaseUrl();
  return `${baseUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

export async function fetchPublicBanners() {
  const res = await fetch(buildApiUrl("/banners"), {
    method: "GET",
    next: { revalidate: 60 },
  });
  return handleResponse(res);
}

export async function fetchPublicCategories() {
  const res = await fetch(buildApiUrl("/categories"), {
    method: "GET",
    next: { revalidate: 60 },
  });
  return handleResponse(res);
}

export async function fetchPublicProducts(params = {}) {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      searchParams.set(key, String(value));
    }
  });

  const query = searchParams.toString();
  const url = query
    ? `${buildApiUrl("/products")}?${query}`
    : buildApiUrl("/products");

  const res = await fetch(url, {
    method: "GET",
    next: { revalidate: 60 },
  });
  return handleResponse(res);
}

export async function fetchPublicPosts({
  search = "",
  status = "published",
  page = 1,
  limit = 10,
} = {}) {
  const params = new URLSearchParams({ search, status, page, limit });
  const res = await fetch(`${buildApiUrl("/posts")}?${params}`, {
    method: "GET",
    next: { revalidate: 60 },
  });
  return handleResponse(res);
}

export async function fetchPublicPostBySlug(slug) {
  const res = await fetch(buildApiUrl(`/posts/slug/${slug}`), {
    method: "GET",
    next: { revalidate: 60 },
  });
  return handleResponse(res);
}

export async function submitPublicContact(payload) {
  return postJson("/contacts", payload);
}
