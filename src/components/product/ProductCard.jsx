import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { formatPrice } from "@/lib/utils";

export function ProductCard({ product }) {
  const primaryImg =
    product.images.find((img) => img.isPrimary) || product.images[0];

  return (
    <Link
      href={`/san-pham/${product.slug}`}
      className="group block bg-white rounded-2xl shadow-sm hover:shadow-xl
                 transition-all duration-300 overflow-hidden border border-gray-100"
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-gray-50">
        <Image
          src={primaryImg?.url || "/images/products/placeholder.jpg"}
          alt={primaryImg?.alt || product.name}
          fill
          className="object-contain p-4 group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />

        <div className="absolute top-3 left-3 flex flex-col gap-1">
          {product.isNew && <Badge variant="green">Mới</Badge>}
          {product.isFeatured && <Badge variant="blue">Nổi bật</Badge>}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <p className="text-xs text-brand-600 font-semibold mb-1 uppercase tracking-wide">
          {product.categoryName}
        </p>

        <h3 className="font-semibold text-gray-900 group-hover:text-brand-600
                       transition line-clamp-2 mb-2">
          {product.name}
        </h3>

        <p className="text-sm text-gray-500 line-clamp-2 mb-3">
          {product.shortDescription}
        </p>

        <div className="flex flex-wrap gap-1.5 text-xs text-gray-500 mb-3">
          <span className="bg-gray-100 px-2 py-1 rounded-full">
             {product.coverage}
          </span>
          <span className="bg-gray-100 px-2 py-1 rounded-full">
             {product.colorCount}+ màu
          </span>
        </div>

        {product.price && (
          <div className="pt-3 border-t border-gray-100">
            <span className="text-lg font-bold text-red-600">
              {formatPrice(product.price.min)}
            </span>
            {product.price.min !== product.price.max && (
              <span className="text-sm text-gray-400">
                {" "}~ {formatPrice(product.price.max)}
              </span>
            )}
          </div>
        )}
      </div>
    </Link>
  );
}