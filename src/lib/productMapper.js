function toNumber(value) {
  const num = Number(value);
  return Number.isFinite(num) ? num : null;
}

function normalizeImages(product) {
  const productName = product?.name || "Sản phẩm";
  const baseImage = product?.image_url
    ? {
        url: product.image_url,
        alt: productName,
        isPrimary: true,
      }
    : null;

  const mapped = Array.isArray(product?.images)
    ? product.images
        .map((img, index) => ({
          url: img?.url || img?.image_url,
          alt: img?.alt || productName,
          isPrimary:
            img?.isPrimary === true || img?.order_index === 0 || index === 0,
        }))
        .filter((img) => Boolean(img.url))
    : [];

  if (baseImage && !mapped.some((img) => img.url === baseImage.url)) {
    return [baseImage, ...mapped];
  }

  if (mapped.length > 0) {
    return mapped;
  }

  return [
    {
      url: "/images/products/placeholder.jpg",
      alt: productName,
      isPrimary: true,
    },
  ];
}

export function normalizeProduct(rawProduct = {}) {
  const listPrice = toNumber(rawProduct.price);
  const salePrice = toNumber(rawProduct.sale_price);
  const priceCandidates = [salePrice, listPrice].filter(
    (value) => Number.isFinite(value) && value > 0
  );
  const minPrice = priceCandidates.length ? Math.min(...priceCandidates) : null;
  const maxPrice = priceCandidates.length ? Math.max(...priceCandidates) : null;

  const volume = rawProduct.volume || rawProduct.dung_tich || "";
  const brand = rawProduct.brand || rawProduct.hang || "";

    return {
      id: rawProduct.id,
      name: rawProduct.name || "Sản phẩm",
      slug: rawProduct.slug,
      categoryId: rawProduct.categoryId || rawProduct.category_id || "uncategorized",
      categoryName:
      rawProduct.categoryName ||
      rawProduct.category_name ||
      rawProduct.category ||
      "Chưa phân loại",
    shortDescription:
      rawProduct.shortDescription ||
      rawProduct.short_description ||
      rawProduct.description ||
      "",
    description: rawProduct.description || "",
    brand,
    volume,
    images: normalizeImages(rawProduct),
    price:
      minPrice !== null || maxPrice !== null
        ? {
            min: minPrice,
            max: maxPrice,
          }
        : null,
    coverage: rawProduct.coverage || "Đang cập nhật",
    colorCount: toNumber(rawProduct.colorCount || rawProduct.color_count) || 0,
    specs:
      Array.isArray(rawProduct.specs) && rawProduct.specs.length
        ? rawProduct.specs
        : [
            ...(brand ? [{ label: "Hãng", value: brand }] : []),
            ...(volume ? [{ label: "Thể tích", value: volume }] : []),
          ],
    features: Array.isArray(rawProduct.features) ? rawProduct.features : [],
    applications: Array.isArray(rawProduct.applications)
      ? rawProduct.applications
      : [],
    documents: Array.isArray(rawProduct.documents) ? rawProduct.documents : [],
    isFeatured: Boolean(rawProduct.isFeatured || rawProduct.is_featured),
    isNew: Boolean(rawProduct.isNew || rawProduct.is_new),
    status: rawProduct.status,
    createdAt: rawProduct.createdAt || rawProduct.created_at,
    updatedAt: rawProduct.updatedAt || rawProduct.updated_at,
  };
}

export function normalizeProducts(rawProducts) {
  if (!Array.isArray(rawProducts)) {
    return [];
  }

  return rawProducts.map(normalizeProduct);
}
