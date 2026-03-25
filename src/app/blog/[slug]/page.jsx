import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ArrowLeft, Calendar, User, Share2, Facebook, MessageCircle, Twitter } from "lucide-react";
import { fetchPublicPostBySlug, getImageUrl } from "@/lib/api";

function parseStructuredContent(content = "") {
    const raw = String(content || "").trim();
    if (!raw) {
        return { isHtml: false, blocks: [], toc: [] };
    }

    const hasHtml = /<\/?[a-z][\s\S]*>/i.test(raw);
    if (hasHtml) {
        return { isHtml: true, html: raw, blocks: [], toc: [] };
    }

    const blocks = raw
        .split(/\n\s*\n/)
        .map((block) => block.trim())
        .filter(Boolean)
        .map((block) => {
            const lines = block
                .split(/\n+/)
                .map((line) => line.trim())
                .filter(Boolean);

            const firstLine = lines[0] || "";
            const numberedHeading = firstLine.match(/^(?:#{1,3}\s+)?(\d+)[.)]\s+(.+)/);
            const markdownHeading = firstLine.match(/^#{1,3}\s+(.+)/);
            const plainHeading = !numberedHeading && !markdownHeading && lines.length === 1 && firstLine.length <= 80 && !/[.!?]$/.test(firstLine);

            if (numberedHeading) {
                return {
                    type: "heading",
                    order: Number(numberedHeading[1]),
                    title: numberedHeading[2].trim(),
                    rawTitle: firstLine,
                };
            }

            if (markdownHeading) {
                return {
                    type: "heading",
                    order: null,
                    title: markdownHeading[1].trim(),
                    rawTitle: firstLine,
                };
            }

            if (plainHeading) {
                return {
                    type: "heading",
                    order: null,
                    title: firstLine,
                    rawTitle: firstLine,
                };
            }

            const listLines = lines.filter((line) => /^[-•*]\s+/.test(line) || /^\d+[.)]\s+/.test(line));
            if (listLines.length === lines.length && lines.length > 0) {
                const isOrdered = /^\d+[.)]\s+/.test(lines[0]);
                return {
                    type: "list",
                    ordered: isOrdered,
                    items: lines.map((line) =>
                        line.replace(/^[-•*]\s+/, "").replace(/^\d+[.)]\s+/, "")
                    ),
                };
            }

            return { type: "paragraph", text: block };
        });

    const toc = blocks
        .filter((block) => block.type === "heading")
        .map((block, index) => ({
            id: `section-${index + 1}`,
            title: block.title,
            order: block.order,
        }));

    return { isHtml: false, blocks, toc };
}

function renderStructuredContent(parsed) {
    if (!parsed.blocks.length) {
        return (
            <p className="text-gray-500">
                Bài viết chưa có nội dung.
            </p>
        );
    }

    const headingIndexMap = new Map();
    let headingCounter = 0;
    parsed.blocks.forEach((block) => {
        if (block.type === "heading") {
            headingCounter += 1;
            headingIndexMap.set(block, headingCounter);
        }
    });

    return (
        <div className="space-y-8">
            {parsed.blocks.map((block, idx) => {
                if (block.type === "heading") {
                    const sectionNumber = headingIndexMap.get(block);
                    return (
                        <section
                            key={`${block.rawTitle}-${idx}`}
                            id={`section-${sectionNumber}`}
                            className="space-y-3 scroll-mt-28"
                        >
                            <div className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-[11px] font-bold text-brand-600 uppercase tracking-widest">
                                Mục {sectionNumber}
                            </div>
                            <h2 className="text-2xl md:text-3xl font-black text-gray-900 tracking-tight">
                                {block.title}
                            </h2>
                        </section>
                    );
                }

                if (block.type === "list") {
                    return block.ordered ? (
                        <ol key={`list-${idx}`} className="list-decimal pl-6 space-y-3 text-gray-700 leading-8">
                            {block.items.map((item, itemIdx) => (
                                <li key={itemIdx}>{item}</li>
                            ))}
                        </ol>
                    ) : (
                        <ul key={`list-${idx}`} className="list-disc pl-6 space-y-3 text-gray-700 leading-8">
                            {block.items.map((item, itemIdx) => (
                                <li key={itemIdx}>{item}</li>
                            ))}
                        </ul>
                    );
                }

                return (
                    <p key={`para-${idx}`} className="text-gray-700 leading-8 text-lg whitespace-pre-line">
                        {block.text}
                    </p>
                );
            })}
        </div>
    );
}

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

    const parsedContent = parseStructuredContent(post.content);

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
                            <Image
                                src={getImageUrl(post.image_url) || "https://images.unsplash.com/photo-1562259949-e8e7689d7828?q=80&w=1200&auto=format&fit=crop"}
                                alt={post.title}
                                fill
                                unoptimized
                                className="absolute inset-0 w-full h-full object-cover"
                                sizes="100vw"
                            />
                        </div>

                        {/* Body */}
                        {!parsedContent.isHtml && parsedContent.toc.length > 0 && (
                            <div className="mb-10 rounded-3xl border border-gray-100 bg-gray-50/80 p-6">
                                <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-4">
                                    Mục lục
                                </p>
                                <div className="grid gap-3 sm:grid-cols-2">
                                    {parsedContent.toc.map((item, index) => (
                                        <a
                                            key={`${item.title}-${index}`}
                                            href={`#section-${index + 1}`}
                                            className="rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-gray-700 border border-gray-100 hover:border-brand-200 hover:text-brand-700 hover:shadow-md transition-all"
                                        >
                                            {item.order ? `${item.order}. ` : ""}
                                            {item.title}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div className="prose prose-lg max-w-none prose-brand prose-headings:font-black prose-headings:tracking-tight prose-headings:mt-10 prose-headings:mb-4 prose-p:leading-8 prose-p:text-gray-700 prose-img:rounded-3xl prose-img:shadow-xl prose-ul:space-y-2">
                            {parsedContent.isHtml ? (
                                <div dangerouslySetInnerHTML={{ __html: parsedContent.html }} />
                            ) : (
                                renderStructuredContent(parsedContent)
                            )}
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
