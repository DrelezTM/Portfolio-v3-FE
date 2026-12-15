import { useEffect, useState } from 'react';
import { User, ArrowRight } from 'lucide-react';
import { api, formatDate, getMediaUrl } from '../lib/api';

export default function Articles() {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let active = true;
        api.getArticles(3)
            .then((res) => {
                if (!active) return;
                setArticles(res?.articles?.data || []);
            })
            .catch((err) => {
                if (!active) return;
                setError(err.message || 'Failed to load articles.');
            })
            .finally(() => {
                if (active) setLoading(false);
            });

        return () => {
            active = false;
        };
    }, []);

    return (
        <section id="articles" className="relative py-24 border-t border-b border-border">
            <div className="max-w-6xl mx-auto px-6">
                <div className="mb-12 text-left">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-card/50 mb-6">
                        <span className="text-xs font-mono text-emerald-500">06 — Articles</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2 typewriter-trigger">
                        Latest Articles
                    </h2>
                    <p className="text-sm text-muted-foreground max-w-2xl">
                        Thoughts, tutorials, and insights on web development and technology.
                    </p>
                </div>

                {loading && (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" aria-busy="true" aria-label="Loading articles">
                        {[1, 2, 3].map((n) => (
                            <div
                                key={n}
                                className="rounded-xl border border-border bg-card overflow-hidden flex flex-col h-full w-full animate-pulse"
                            >
                                <div className="aspect-video relative bg-muted-foreground/15">
                                    <div className="absolute top-3 right-3 h-6 w-24 rounded-md bg-muted-foreground/20" />
                                </div>
                                <div className="p-6 flex flex-col flex-1">
                                    <div className="h-5 w-20 rounded bg-muted-foreground/15 mb-3" />
                                    <div className="h-5 w-5/6 rounded bg-muted-foreground/20 mb-3" />
                                    <div className="space-y-2 mb-4 flex-1">
                                        <div className="h-3.5 w-full rounded bg-muted-foreground/15" />
                                        <div className="h-3.5 w-4/5 rounded bg-muted-foreground/15" />
                                    </div>
                                    <div className="flex items-center justify-between border-t border-border/80 pt-4 mt-auto">
                                        <div className="h-3.5 w-24 rounded bg-muted-foreground/15" />
                                        <div className="h-3.5 w-20 rounded bg-muted-foreground/15" />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {!loading && error && (
                    <div className="rounded-xl border border-border bg-card/50 p-6 text-sm text-muted-foreground">
                        Unable to load articles: {error}
                    </div>
                )}

                {!loading && !error && articles.length === 0 && (
                    <div className="rounded-xl border border-border bg-card/50 p-6 text-sm text-muted-foreground">
                        No articles published yet.
                    </div>
                )}

                {!loading && !error && articles.length > 0 && (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {articles.map((article) => {
                            const thumbnailUrl = getMediaUrl(article.thumbnail);
                            const authorName = article.user?.fullname || article.user?.username || 'Unknown';

                            return (
                                <div
                                    key={article.id}
                                    className="group card-hover glow rounded-xl border border-border bg-card overflow-hidden flex flex-col h-full w-full"
                                >
                                    <div className="aspect-video relative overflow-hidden bg-muted/30">
                                        {thumbnailUrl ? (
                                            <img
                                                src={thumbnailUrl}
                                                alt={article.title}
                                                className="w-full h-full object-cover scale-[1.01] group-hover:scale-105 transition-transform duration-500"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center text-xs font-mono text-muted-foreground">
                                                No thumbnail
                                            </div>
                                        )}
                                        {article.created_at && (
                                            <div className="absolute top-3 right-3 bg-background/80 backdrop-blur-md px-2.5 py-1 rounded-md border border-border/80 text-xs font-medium text-foreground">
                                                {formatDate(article.created_at)}
                                            </div>
                                        )}
                                    </div>
                                    <div className="p-6 flex flex-col flex-1">
                                        {article.category && (
                                            <div className="flex flex-wrap gap-2 mb-3">
                                                <a
                                                    href={`#category-${article.category.slug}`}
                                                    className="px-2 py-0.5 rounded text-xs font-mono bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20 transition-colors"
                                                >
                                                    {article.category.name}
                                                </a>
                                            </div>
                                        )}
                                        <a href={`#article-${article.slug}`} className="flex flex-col flex-1 group/text">
                                            <h3 className="text-lg font-semibold mb-2 group-hover:text-primary">
                                                {article.title}
                                            </h3>
                                            {article.description && (
                                                <p className="text-sm text-muted-foreground mb-4 flex-1">
                                                    {article.description}
                                                </p>
                                            )}
                                        </a>
                                        <div className="flex items-center justify-between border-t border-border/80 pt-4 mt-auto">
                                            <span className="text-xs font-medium text-foreground flex items-center gap-1.5">
                                                <User className="w-3.5 h-3.5 text-muted-foreground" strokeWidth="2" />
                                                {authorName}
                                            </span>
                                            <a
                                                href={`#article-${article.slug}`}
                                                className="text-xs font-medium text-primary hover:underline inline-flex items-center gap-1 group-hover:gap-2 transition-all duration-300"
                                            >
                                                Read more
                                                <ArrowRight
                                                    className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-0.5"
                                                    strokeWidth="2"
                                                />
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}

                <div className="mt-12 flex justify-center">
                    <a
                        href="/articles"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-border bg-card hover:bg-accent hover:text-primary text-sm font-medium transition-all duration-300 group shadow-sm"
                    >
                        <span>View all articles</span>
                        <ArrowRight
                            className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 text-primary"
                            strokeWidth="2"
                        />
                    </a>
                </div>
            </div>
        </section>
    );
}
