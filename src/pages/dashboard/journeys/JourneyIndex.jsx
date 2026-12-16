import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Pencil, Plus, RefreshCw, Trash2 } from 'lucide-react';
import { api, formatMonthYear } from '../../../lib/api';
import { PageHeader, TableSkeleton } from '../../../components/dashboard/ui';
import Pagination from '../../../components/dashboard/Pagination';

const PER_PAGE = 10;

export default function JourneyIndex() {
    const [items, setItems] = useState([]);
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const loadItems = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const res = await api.getJourneys();
            const combined = [
                ...(res?.journeys?.experience || []),
                ...(res?.journeys?.education || []),
            ];
            setItems(combined);
        } catch (err) {
            setError(err.message || 'Failed to load journeys.');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadItems();
    }, [loadItems]);

    const { pagedItems, meta } = useMemo(() => {
        const total = items.length;
        const lastPage = Math.max(1, Math.ceil(total / PER_PAGE));
        const safePage = Math.min(page, lastPage);
        const start = (safePage - 1) * PER_PAGE;
        const slice = items.slice(start, start + PER_PAGE);
        return {
            pagedItems: slice,
            meta: {
                current_page: safePage,
                last_page: lastPage,
                total,
                from: total === 0 ? 0 : start + 1,
                to: start + slice.length,
            },
        };
    }, [items, page]);

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this journey?')) return;
        try {
            await api.deleteJourney(id);
            if (pagedItems.length === 1 && page > 1) setPage((p) => p - 1);
            loadItems();
        } catch (err) {
            setError(err.message || 'Failed to delete journey.');
        }
    };

    return (
        <div>
            <PageHeader badge="Dashboard — Journeys" title="Manage Journeys">
                <button
                    type="button"
                    onClick={loadItems}
                    className="inline-flex items-center gap-1.5 h-9 px-3 rounded-md border border-border bg-card text-xs font-mono text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
                >
                    <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                    Refresh
                </button>
                <Link
                    to="/dashboard/journeys/create"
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
                    No journeys found yet.
                </div>
            ) : (
                <div className="space-y-3">
                    {pagedItems.map((item) => (
                        <div
                            key={item.id}
                            className="rounded-xl border border-border bg-card/70 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-primary/30 transition-colors"
                        >
                            <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-2 mb-1">
                                    <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-emerald-500/10 text-emerald-500">
                                        {item.type}
                                    </span>
                                    <h3 className="font-semibold text-sm">{item.title}</h3>
                                </div>
                                <p className="text-xs text-muted-foreground">
                                    {item.organization} · {formatMonthYear(item.start_date)} –{' '}
                                    {item.end_date ? formatMonthYear(item.end_date) : 'Present'}
                                </p>
                            </div>
                            <div className="flex items-center gap-1.5 shrink-0">
                                <Link
                                    to={`/dashboard/journeys/${item.id}/edit`}
                                    state={{ item }}
                                    className="inline-flex items-center justify-center w-8 h-8 rounded-md border border-border bg-background text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
                                    aria-label="Edit journey"
                                >
                                    <Pencil className="w-3.5 h-3.5" />
                                </Link>
                                <button
                                    type="button"
                                    onClick={() => handleDelete(item.id)}
                                    className="inline-flex items-center justify-center w-8 h-8 rounded-md border border-border bg-background text-muted-foreground hover:text-red-500 hover:border-red-500/40 transition-colors"
                                    aria-label="Delete journey"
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
