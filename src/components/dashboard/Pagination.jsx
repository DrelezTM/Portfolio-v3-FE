import { ChevronLeft, ChevronRight } from 'lucide-react';

function getPageNumbers(currentPage, lastPage) {
    if (lastPage <= 7) {
        return Array.from({ length: lastPage }, (_, i) => i + 1);
    }

    const pages = [1];
    const start = Math.max(2, currentPage - 1);
    const end = Math.min(lastPage - 1, currentPage + 1);

    if (start > 2) pages.push('...');
    for (let i = start; i <= end; i += 1) pages.push(i);
    if (end < lastPage - 1) pages.push('...');
    pages.push(lastPage);

    return pages;
}

export default function Pagination({ meta, onPageChange }) {
    if (!meta || !meta.total) return null;

    const currentPage = meta.current_page || 1;
    const lastPage = meta.last_page || 1;
    const from = meta.from ?? 0;
    const to = meta.to ?? 0;
    const total = meta.total ?? 0;

    const pages = getPageNumbers(currentPage, lastPage);

    return (
        <div className="mt-6 pt-4 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs font-mono text-muted-foreground">
                Showing <span className="text-foreground">{from}</span>–
                <span className="text-foreground">{to}</span> of{' '}
                <span className="text-foreground">{total}</span>
            </p>

            <div className="flex items-center gap-1">
                <button
                    type="button"
                    disabled={currentPage <= 1}
                    onClick={() => onPageChange(currentPage - 1)}
                    className="inline-flex items-center justify-center w-8 h-8 rounded-md border border-border bg-card text-muted-foreground hover:text-foreground hover:bg-accent disabled:opacity-40 disabled:pointer-events-none transition-colors"
                    aria-label="Previous page"
                >
                    <ChevronLeft className="w-4 h-4" />
                </button>

                {pages.map((p, idx) =>
                    p === '...' ? (
                        <span
                            key={`ellipsis-${idx}`}
                            className="px-2 text-xs font-mono text-muted-foreground select-none"
                        >
                            ...
                        </span>
                    ) : (
                        <button
                            key={p}
                            type="button"
                            onClick={() => onPageChange(p)}
                            className={`inline-flex items-center justify-center min-w-[2rem] h-8 px-2 rounded-md border text-xs font-mono transition-colors ${
                                p === currentPage
                                    ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-500 font-semibold'
                                    : 'border-border bg-card text-muted-foreground hover:text-foreground hover:bg-accent'
                            }`}
                        >
                            {p}
                        </button>
                    )
                )}

                <button
                    type="button"
                    disabled={currentPage >= lastPage}
                    onClick={() => onPageChange(currentPage + 1)}
                    className="inline-flex items-center justify-center w-8 h-8 rounded-md border border-border bg-card text-muted-foreground hover:text-foreground hover:bg-accent disabled:opacity-40 disabled:pointer-events-none transition-colors"
                    aria-label="Next page"
                >
                    <ChevronRight className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
}
