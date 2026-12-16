import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Pencil, Plus, RefreshCw, Trash2 } from 'lucide-react';
import { api, formatDate } from '../../../lib/api';
import { PageHeader, TableSkeleton } from '../../../components/dashboard/ui';
import Pagination from '../../../components/dashboard/Pagination';

const PER_PAGE = 10;

export default function ArticleIndex() {
    const [items, setItems] = useState([]);
    const [meta, setMeta] = useState(null);
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const loadItems = useCallback(async (targetPage = page) => {
        setLoading(true);
        setError('');
        try {
            const res = await api.getPosts({ page: targetPage, limit: PER_PAGE });
            setItems(res?.articles?.data || []);
            setMeta(res?.articles || null);
        } catch (err) {
            setError(err.message || 'Failed to load articles.');
        } finally {
            setLoading(false);
        }
    }, [page]);

    useEffect(() => {
        loadItems(page);
    }, [loadItems, page]);

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this article?')) return;
        try {
            await api.deletePost(id);
            if (items.length === 1 && page > 1) setPage((p) => p - 1);
            else loadItems(page);
        } catch (err) {
            setError(err.message || 'Failed to delete article.');
        }
    };

    return (
        <div>
            <PageHeader badge="Dashboard — Articles" title="Manage Articles">
                <button
                    type="button"
                    onClick={() => loadItems(page)}
                    className="inline-flex items-center gap-1.5 h-9 px-3 rounded-md border border-border bg-card text-xs font-mono text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
                >
                    <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                    Refresh
                </button>
                <Link
                    to="/dashboard/articles/create"
                    className="inline-flex items-center gap-1.5 h-9 px-4 rounded-md bg-primary text-primary-foreground text-xs font-medium hover:bg-primary/90 transition-colors"
                >
                    <Plus className="w-4 h-4" />
                    Add New
                </Link>
            </PageHeader>

            {error && (
                <div className="mb-6 rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-xs font-mono text-destructive dark:text-red-400">
                    {error}
                </div>
            )}

            {loading ? (
                <TableSkeleton />
            ) : items.length === 0 ? (
                <div className="rounded-xl border border-border bg-card/50 p-8 text-center text-sm text-muted-foreground">
                    No articles found yet.
                </div>
            ) : (
                <div className="space-y-3">
                    {items.map((item) => (
                        <div
                            key={item.id}
                            className="rounded-xl border border-border bg-card/70 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-primary/30 transition-colors"
                        >
                            <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-2 mb-1">
                                    <h3 className="font-semibold text-sm truncate">{item.title}</h3>
                                    <span
                                        className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase ${
                                            item.status === 'published'
                                                ? 'bg-emerald-500/10 text-emerald-500'
                                                : 'bg-amber-500/10 text-amber-500'
                                        }`}
                                    >
                                        {item.status}
                                    </span>
                                    {item.category && (
                                        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-muted text-muted-foreground">
                                            {item.category.name}
                                        </span>
                                    )}
                                </div>
                                <p className="text-xs font-mono text-muted-foreground truncate">
                                    /{item.slug} · {formatDate(item.created_at)}
                                </p>
                            </div>
                            <div className="flex items-center gap-1.5 shrink-0">
                                <Link
                                    to={`/dashboard/articles/${item.id}/edit`}
                                    state={{ item }}
                                    className="inline-flex items-center justify-center w-8 h-8 rounded-md border border-border bg-background text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
                                    aria-label="Edit article"
                                >
                                    <Pencil className="w-3.5 h-3.5" />
                                </Link>
                                <button
                                    type="button"
                                    onClick={() => handleDelete(item.id)}
                                    className="inline-flex items-center justify-center w-8 h-8 rounded-md border border-border bg-background text-muted-foreground hover:text-red-500 hover:border-red-500/40 transition-colors"
                                    aria-label="Delete article"
                                >
                                    <Trash2 className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {!loading && <Pagination meta={meta} onPageChange={setPage} />}
        </div>
    );
}
