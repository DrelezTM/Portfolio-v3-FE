import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, User, X } from 'lucide-react';
import PublicLayout from '../components/PublicLayout';
import Pagination from '../components/dashboard/Pagination';
import { api, formatDate, getMediaUrl } from '../lib/api';

const PER_PAGE = 10;

export default function ArticlesPage() {
    const [articles, setArticles] = useState([]);
    const [meta, setMeta] = useState(null);
    const [page, setPage] = useState(1);
    const [searchInput, setSearchInput] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const loadArticles = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const res = await api.getArticles({ page, limit: PER_PAGE, search: searchQuery });
            setArticles(res?.articles?.data || []);
            setMeta(res?.articles || null);
        } catch (err) {
            setError(err.message || 'Failed to load articles.');
        } finally {
            setLoading(false);
        }
    }, [page, searchQuery]);

    useEffect(() => {
        loadArticles();
    }, [loadArticles]);

    const handleSearch = (e) => {
        e.preventDefault();
        setPage(1);
        setSearchQuery(searchInput.trim());
    };

    const handleClearSearch = () => {
        setSearchInput('');
        setSearchQuery('');
        setPage(1);
    };

    return (
        <PublicLayout>
            <div className="max-w-6xl mx-auto px-6">
                {/* Header */}
                <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-card/50 mb-4">
                            <span className="text-xs font-mono text-emerald-500">Blog — Articles</span>
                        </div>
                        <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">All Articles</h1>
                        <p className="text-sm text-muted-foreground max-w-xl">
                            Thoughts, tutorials, and technical notes on fullstack web development, backend engineering, and modern UI.
                        </p>
                    </div>

                    <form onSubmit={handleSearch} className="flex items-center gap-2 w-full md:w-80">
                        <div className="relative flex-1">
                            <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                            <input
                                type="text"
                                value={searchInput}
                                onChange={(e) => setSearchInput(e.target.value)}
                                placeholder="Search articles..."
                                className="w-full h-10 pl-9 pr-8 rounded-md border border-input bg-card text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-ring"
                            />
                            {searchInput && (
                                <button
                                    type="button"
                                    onClick={handleClearSearch}
                                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                                    aria-label="Clear search"
                                >
                                    <X className="w-3.5 h-3.5" />
                                </button>
                            )}
                        </div>
                        <button
                            type="submit"
                            className="h-10 px-4 rounded-md bg-primary text-primary-foreground text-xs font-medium hover:bg-primary/90 transition-colors shrink-0"
                        >
                            Search
                        </button>
                    </form>
                </div>

                {/* Loading Skeleton */}
                {loading && (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" aria-busy="true">
                        {[1, 2, 3, 4, 5, 6].map((n) => (
                            <div
                                key={n}
                                className="rounded-xl border border-border bg-card overflow-hidden flex flex-col h-full animate-pulse"
                            >
                                <div className="aspect-video bg-muted-foreground/15" />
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
                    <div className="rounded-xl border border-border bg-card/50 p-8 text-center text-sm text-muted-foreground">
                        {searchQuery ? `No articles matching "${searchQuery}".` : 'No articles published yet.'}
                    </div>
                )}

                {!loading && !error && articles.length > 0 && (
                    <>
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
                                            {article.category && (
                                                <div className="flex flex-wrap gap-2 mb-3">
                                                    <Link
                                                        to={`/categories/${article.category.slug}`}
                                                        className="px-2 py-0.5 rounded text-xs font-mono bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20 transition-colors"
                                                    >
                                                        {article.category.name}
                                                    </Link>
                                                </div>
                                            )}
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

                        <Pagination meta={meta} onPageChange={setPage} />
                    </>
                )}
            </div>
        </PublicLayout>
    );
}
