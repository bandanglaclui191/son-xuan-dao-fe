import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ArrowLeft, Calendar, User, Share2, Facebook, MessageCircle, Twitter } from "lucide-react";
import { fetchPublicPostBySlug } from "@/lib/api";

export async function generateMetadata({ params }) {
    const p = await params;
    try {
        const post = await fetchPublicPostBySlug(p.slug);
        return {
            title: `${post.title} - Tin Tức Sơn Xuân Đạo`,
            description: post.excerpt || "Đọc bài viết mới nhất trên Sơn Xuân Đạo",
        };
    } catch {
        return { title: "Bài viết không tồn tại" };
    }
}

export default async function BlogDetailPage({ params }) {
    const p = await params;
    let post = null;
    
    try {
        post = await fetchPublicPostBySlug(p.slug);
    } catch {
        // lỗi fetching
    }

    if (!post) notFound();

    return (
        <div className="bg-white">
            {/* Header / Breadcrumb */}
            <section className="py-8 border-b border-gray-50">
                <div className="container mx-auto px-4">
                    <Breadcrumb
                        items={[
                            { label: "Trang chủ", href: "/" },
                            { label: "Tin tức", href: "/blog" },
                            { label: post.title },
                        ]}
                    />
                </div>
            </section>

            {/* Article Content */}
            <article className="py-12 lg:py-20">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        {/* Meta */}
                        <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">
                            <span className="text-brand-600 bg-brand-50 px-3 py-1 rounded-full border border-brand-100">
                                {post.category || "Tin Tức Sơn"}
                            </span>
                            <span className="flex items-center gap-1.5">
                                <Calendar size={14} className="text-brand-500" />
                                {new Date(post.created_at || new Date()).toLocaleDateString("vi-VN")}
                            </span>
                            <span className="flex items-center gap-1.5">
                                <User size={14} className="text-brand-500" />
                                {post.author || "Quản trị viên"}
                            </span>
                        </div>

                        <h1 className="text-3xl md:text-5xl font-black text-gray-900 leading-tight mb-8">
                            {post.title}
                        </h1>

                        <p className="text-xl text-gray-500 font-medium leading-relaxed italic border-l-4 border-brand-200 pl-6 mb-12">
                            {post.excerpt}
                        </p>

                        {/* Featured Image */}
                        <div className="aspect-[21/9] relative rounded-3xl overflow-hidden bg-gray-100 mb-12 shadow-2xl shadow-gray-200/50">
                            <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300" />
                            <img
                                src={post.image_url || "https://images.unsplash.com/photo-1562259949-e8e7689d7828?q=80&w=1200&auto=format&fit=crop"}
                                alt={post.title}
                                className="absolute inset-0 w-full h-full object-cover"
                            />
                        </div>

                        {/* Body */}
                        <div className="prose prose-lg max-w-none prose-brand prose-headings:font-black prose-headings:tracking-tight prose-img:rounded-3xl">
                            {/* Giả định nội dung là HTML */}
                            <div dangerouslySetInnerHTML={{ __html: post.content }} />
                        </div>

                        {/* Footer / Share */}
                        <div className="mt-16 pt-8 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-6">
                            <Link
                                href="/blog"
                                className="flex items-center gap-2 text-sm font-bold text-gray-900 hover:text-brand-600 transition-colors"
                            >
                                <ArrowLeft size={16} />
                                Quay lại danh sách
                            </Link>

                            <div className="flex items-center gap-4">
                                <span className="text-sm font-bold text-gray-400">Chia sẻ:</span>
                                <button className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 hover:bg-brand-50 hover:text-brand-600 transition-all">
                                    <Facebook size={18} />
                                </button>
                                <button className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 hover:bg-brand-50 hover:text-brand-600 transition-all">
                                    <Twitter size={18} />
                                </button>
                                <button className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 hover:bg-brand-50 hover:text-brand-600 transition-all">
                                    <MessageCircle size={18} />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </article>

            {/* Related Posts Placeholder */}
            <section className="py-16 bg-gray-50">
                <div className="container mx-auto px-4">
                    <h3 className="text-2xl font-black text-gray-900 mb-8 text-center">Bài viết liên quan</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Placeholder cards */}
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="bg-white rounded-3xl p-6 h-40 border border-gray-100 animate-pulse">
                                <div className="w-20 h-4 bg-gray-100 rounded mb-4" />
                                <div className="w-full h-8 bg-gray-100 rounded mb-2" />
                                <div className="w-2/3 h-8 bg-gray-100 rounded" />
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
