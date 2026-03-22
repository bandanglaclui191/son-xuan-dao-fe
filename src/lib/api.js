const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

async function handleResponse(res) {
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Có lỗi xảy ra');
  return data.data;
}

// ── GET Danh sách bài viết (Public) ──
export async function fetchPublicPosts({ search = '', status = 'published', page = 1, limit = 10 } = {}) {
  // mặc định frontend public chỉ lấy bài viết đã xuất bản (published)
  const params = new URLSearchParams({ search, status, page, limit });
  const res = await fetch(`${API_URL}/posts?${params}`, {
    method: 'GET',
    // ISR: revalidate mỗi 60s để load dữ liệu mới mà vẫn tối ưu cache Next.js
    next: { revalidate: 60 } 
  });
  return handleResponse(res);
}

// ── GET Chi tiết 1 bài viết theo SLUG (Public) ──
export async function fetchPublicPostBySlug(slug) {
  const res = await fetch(`${API_URL}/posts/slug/${slug}`, {
    method: 'GET',
    next: { revalidate: 60 }
  });
  return handleResponse(res);
}
