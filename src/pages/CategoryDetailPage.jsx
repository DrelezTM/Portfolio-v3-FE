import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Layers, User } from 'lucide-react';
import PublicLayout from '../components/PublicLayout';
import { api, formatDate, getMediaUrl } from '../lib/api';

export default function CategoryDetailPage() {
    const { slug } = useParams();
    const [category, setCategory] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        let active = true;
        setLoading(true);
        setError('');
        api.getCategoryBySlug(slug)
            .then((res) => {
                if (!active) return;
                setCategory(res?.category || null);
            })
            .catch((err) => {
                if (!active) return;
                setError(err.message || 'Category not found.');
            })
            .finally(() => {
                if (active) setLoading(false);
            });

        return () => {
            active = false;
        };
    }, [slug]);

    const articles = (category?.articles || []).filter((a) => a.status === 'published');

    return (
        <PublicLayout>
            <div className="max-w-6xl mx-auto px-6">
                <Link
                    to="/categories"
                    className="inline-flex items-center gap-2 h-9 px-4 rounded-md border border-input bg-background hover:bg-accent text-xs font-medium transition-colors mb-8"
                >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Back to categories
                </Link>

                {loading && (
                    <div className="space-y-8 animate-pulse" aria-busy="true">
                        <div className="space-y-3">
                            <div className="h-6 w-36 rounded-full bg-muted-foreground/15" />
                            <div className="h-10 w-64 rounded bg-muted-foreground/20" />
                            <div className="h-4 w-96 max-w-full rounded bg-muted-foreground/15" />
                        </div>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {[1, 2, 3].map((n) => (
                                <div key={n} className="rounded-xl border border-border bg-card h-80" />
                            ))}
                        </div>
                    </div>
                )}

                {!loading && error && (
                    <div className="rounded-xl border border-border bg-card/60 p-8 text-center text-sm text-muted-foreground">
                        {error}
                    </div>
                )}

                {!loading && !error && category && (
                    <>
                        <div className="mb-12">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-card/50 mb-4">
                                <Layers className="w-3.5 h-3.5 text-emerald-500" />
                                <span className="text-xs font-mono text-emerald-500">Category · /{category.slug}</span>
                            </div>
                            <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">{category.name}</h1>
                            {category.description && (
                                <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
                                    {category.description}
                                </p>
                            )}
                        </div>

                        {articles.length === 0 ? (
                            <div className="rounded-xl border border-border bg-card/50 p-8 text-center text-sm text-muted-foreground">
                                No published articles in this category yet.
                            </div>
                        ) : (
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {articles.map((article) => {
                                    const thumbnailUrl = getMediaUrl(article.thumbnail) || '/assets/dummy/thumbnail.webp';
                                    const authorName = article.user?.fullname || article.user?.username || 'Unknown';

                                    return (
                                        <div
                                            key={article.id}
                                            className="group card-hover glow rounded-xl border border-border bg-card overflow-hidden flex flex-col h-full w-full"
                                        >
                                            <div className="aspect-video relative overflow-hidden bg-muted/30">
                                                <img
                                                    src={thumbnailUrl}
                                                    alt={article.title}
                                                    onError={(e) => {
                                                        e.currentTarget.onerror = null;
                                                        e.currentTarget.src = '/assets/dummy/thumbnail.webp';
                                                    }}
                                                    className="w-full h-full object-cover scale-[1.01] group-hover:scale-105 transition-transform duration-500"
                                                />
                                                {article.created_at && (
                                                    <div className="absolute top-3 right-3 bg-background/80 backdrop-blur-md px-2.5 py-1 rounded-md border border-border/80 text-xs font-medium text-foreground">
                                                        {formatDate(article.created_at)}
                                                    </div>
                                                )}
                                            </div>

                                            <div className="p-6 flex flex-col flex-1">
                                                <Link
                                                    to={`/articles/${article.slug}`}
                                                    className="flex flex-col flex-1 group/text"
                                                >
                                                    <h2 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                                                        {article.title}
                                                    </h2>
                                                    {article.description && (
                                                        <p className="text-sm text-muted-foreground mb-4 flex-1 line-clamp-3">
                                                            {article.description}
                                                        </p>
                                                    )}
                                                </Link>
                                                <div className="flex items-center justify-between border-t border-border/80 pt-4 mt-auto">
                                                    <span className="text-xs font-medium text-foreground flex items-center gap-1.5">
                                                        <User className="w-3.5 h-3.5 text-muted-foreground" strokeWidth="2" />
                                                        {authorName}
                                                    </span>
                                                    <Link
                                                        to={`/articles/${article.slug}`}
                                                        className="text-xs font-medium text-primary hover:underline inline-flex items-center gap-1 group-hover:gap-2 transition-all duration-300"
                                                    >
                                                        Read more
                                                        <ArrowRight className="w-3 h-3" strokeWidth="2" />
                                                    </Link>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </>
                )}
            </div>
        </PublicLayout>
    );
}
