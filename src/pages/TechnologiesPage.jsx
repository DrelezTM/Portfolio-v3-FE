import { useCallback, useEffect, useState } from 'react';
import { Code2, Search, X } from 'lucide-react';
import PublicLayout from '../components/PublicLayout';
import Pagination from '../components/dashboard/Pagination';
import { api } from '../lib/api';

const PER_PAGE = 12;

export default function TechnologiesPage() {
    const [technologies, setTechnologies] = useState([]);
    const [meta, setMeta] = useState(null);
    const [page, setPage] = useState(1);
    const [searchInput, setSearchInput] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const loadTechnologies = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const res = await api.getTechnologies({ page, limit: PER_PAGE, search: searchQuery });
            setTechnologies(res?.technologies?.data || []);
            setMeta(res?.technologies || null);
        } catch (err) {
            setError(err.message || 'Failed to load technologies.');
        } finally {
            setLoading(false);
        }
    }, [page, searchQuery]);

    useEffect(() => {
        loadTechnologies();
    }, [loadTechnologies]);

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
                            <span className="text-xs font-mono text-emerald-500">Stack — Technologies</span>
                        </div>
                        <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Technologies</h1>
                        <p className="text-sm text-muted-foreground max-w-xl">
                            Frameworks, libraries, and databases powering my fullstack projects.
                        </p>
                    </div>

                    <form onSubmit={handleSearch} className="flex items-center gap-2 w-full md:w-80">
                        <div className="relative flex-1">
                            <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                            <input
                                type="text"
                                value={searchInput}
                                onChange={(e) => setSearchInput(e.target.value)}
                                placeholder="Search technologies..."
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
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" aria-busy="true">
                        {[1, 2, 3, 4, 5, 6].map((n) => (
                            <div key={n} className="rounded-xl border border-border bg-card p-6 h-40 animate-pulse space-y-3">
                                <div className="w-9 h-9 rounded-lg bg-muted-foreground/15" />
                                <div className="h-5 w-1/2 rounded bg-muted-foreground/20" />
                                <div className="h-3.5 w-full rounded bg-muted-foreground/15" />
                            </div>
                        ))}
                    </div>
                )}

                {!loading && error && (
                    <div className="rounded-xl border border-border bg-card/50 p-6 text-sm text-muted-foreground">
                        Unable to load technologies: {error}
                    </div>
                )}

                {!loading && !error && technologies.length === 0 && (
                    <div className="rounded-xl border border-border bg-card/50 p-8 text-center text-sm text-muted-foreground">
                        {searchQuery ? `No technologies matching "${searchQuery}".` : 'No technologies available yet.'}
                    </div>
                )}

                {!loading && !error && technologies.length > 0 && (
                    <>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {technologies.map((tech) => (
                                <div
                                    key={tech.id}
                                    className="group card-hover glow rounded-xl border border-border bg-card p-6 flex flex-col h-full"
                                >
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="w-9 h-9 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                                            <Code2 className="w-4 h-4" />
                                        </div>
                                        <span className="text-xs font-mono text-emerald-500">/{tech.slug}</span>
                                    </div>
                                    <h2 className="text-base font-semibold mb-2 group-hover:text-primary transition-colors">
                                        {tech.name}
                                    </h2>
                                    <p className="text-sm text-muted-foreground leading-relaxed">
                                        {tech.description || 'No description available.'}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <Pagination meta={meta} onPageChange={setPage} />
                    </>
                )}
            </div>
        </PublicLayout>
    );
}
