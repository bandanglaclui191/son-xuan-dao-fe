const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  process.env.API_BASE_URL ||
  "http://localhost:5000/api";

async function handleResponse(res) {
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Có lỗi xảy ra");
  return data?.data ?? data;
}

function buildApiUrl(path) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const base = API_URL.replace(/\/$/, "");

  // Avoid duplicated /api when base already ends with /api and caller passes /api/*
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

// ── GET Danh sách bài viết (Public) ──
export async function fetchPublicPosts({ search = '', status = 'published', page = 1, limit = 10 } = {}) {
  // mặc định frontend public chỉ lấy bài viết đã xuất bản (published)
  const params = new URLSearchParams({ search, status, page, limit });
  const res = await fetch(`${API_URL}/posts?${params}`, {
    method: "GET",
    // ISR: revalidate mỗi 60s để load dữ liệu mới mà vẫn tối ưu cache Next.js
    next: { revalidate: 60 }
  });
  return handleResponse(res);
}

// ── GET Chi tiết 1 bài viết theo SLUG (Public) ──
export async function fetchPublicPostBySlug(slug) {
  const res = await fetch(`${API_URL}/posts/slug/${slug}`, {
    method: "GET",
    next: { revalidate: 60 }
  });
  return handleResponse(res);
}
