import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers, Search, X } from 'lucide-react';
import PublicLayout from '../components/PublicLayout';
import Pagination from '../components/dashboard/Pagination';
import { api } from '../lib/api';

const PER_PAGE = 9;

export default function CategoriesPage() {
    const [categories, setCategories] = useState([]);
    const [meta, setMeta] = useState(null);
    const [page, setPage] = useState(1);
    const [searchInput, setSearchInput] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const loadCategories = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const res = await api.getCategories({ page, limit: PER_PAGE, search: searchQuery });
            setCategories(res?.categories?.data || []);
            setMeta(res?.categories || null);
        } catch (err) {
            setError(err.message || 'Failed to load categories.');
        } finally {
            setLoading(false);
        }
    }, [page, searchQuery]);

    useEffect(() => {
        loadCategories();
    }, [loadCategories]);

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
                            <span className="text-xs font-mono text-emerald-500">Taxonomy — Categories</span>
                        </div>
                        <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Article Categories</h1>
                        <p className="text-sm text-muted-foreground max-w-xl">
                            Browse articles grouped by topic across web development, backend engineering, UI/UX, and DevOps.
                        </p>
                    </div>

                    <form onSubmit={handleSearch} className="flex items-center gap-2 w-full md:w-80">
                        <div className="relative flex-1">
                            <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                            <input
                                type="text"
                                value={searchInput}
                                onChange={(e) => setSearchInput(e.target.value)}
                                placeholder="Search categories..."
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

                {loading && (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" aria-busy="true">
                        {[1, 2, 3, 4, 5, 6].map((n) => (
                            <div key={n} className="rounded-xl border border-border bg-card p-6 h-52 animate-pulse space-y-3">
                                <div className="flex items-center justify-between">
                                    <div className="w-9 h-9 rounded-lg bg-muted-foreground/15" />
                                    <div className="h-5 w-16 rounded bg-muted-foreground/15" />
                                </div>
                                <div className="h-5 w-1/2 rounded bg-muted-foreground/20" />
                                <div className="h-3.5 w-full rounded bg-muted-foreground/15" />
                                <div className="h-3.5 w-3/4 rounded bg-muted-foreground/15" />
                            </div>
                        ))}
                    </div>
                )}

                {!loading && error && (
                    <div className="rounded-xl border border-border bg-card/50 p-6 text-sm text-muted-foreground">
                        Unable to load categories: {error}
                    </div>
                )}

                {!loading && !error && categories.length === 0 && (
                    <div className="rounded-xl border border-border bg-card/50 p-8 text-center text-sm text-muted-foreground">
                        {searchQuery ? `No categories matching "${searchQuery}".` : 'No categories available yet.'}
                    </div>
                )}

                {!loading && !error && categories.length > 0 && (
                    <>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {categories.map((cat) => {
                                const publishedArticles = (cat.articles || []).filter(
                                    (a) => a.status === 'published'
                                );
                                return (
                                    <div
                                        key={cat.id}
                                        className="group card-hover glow rounded-xl border border-border bg-card p-6 flex flex-col justify-between h-full"
                                    >
                                        <div>
                                            <div className="flex items-center justify-between mb-4">
                                                <div className="w-9 h-9 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                                                    <Layers className="w-4 h-4" />
                                                </div>
                                                <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-emerald-500/10 text-emerald-500">
                                                    {publishedArticles.length} articles
                                                </span>
                                            </div>
                                            <h2 className="text-lg font-semibold mb-1 group-hover:text-primary transition-colors">
                                                {cat.name}
                                            </h2>
                                            <p className="text-xs font-mono text-muted-foreground/80 mb-3">/{cat.slug}</p>
                                            {cat.description && (
                                                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                                                    {cat.description}
                                                </p>
                                            )}
                                        </div>

                                        {publishedArticles.length > 0 && (
                                            <div className="pt-4 border-t border-border/80 space-y-2 mt-auto">
                                                {publishedArticles.slice(0, 3).map((article) => (
                                                    <Link
                                                        key={article.id}
                                                        to={`/articles/${article.slug}`}
                                                        className="flex items-center justify-between gap-2 text-xs text-muted-foreground hover:text-primary transition-colors"
                                                    >
                                                        <span className="truncate">{article.title}</span>
                                                        <ArrowRight className="w-3 h-3 shrink-0" />
                                                    </Link>
                                                ))}
                                            </div>
                                        )}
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
