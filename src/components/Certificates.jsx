import { useEffect, useMemo, useState } from 'react';
import { Award, ChevronDown, ChevronUp, ExternalLink, GraduationCap } from 'lucide-react';
import { api, formatMonthYear } from '../lib/api';

const FILTERS = [
    { key: 'all', label: 'All' },
    { key: 'competition', label: 'Competition' },
    { key: 'training', label: 'Training' },
];

export default function Certificates() {
    const [certificates, setCertificates] = useState([]);
    const [filter, setFilter] = useState('all');
    const [showAll, setShowAll] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let active = true;
        api.getCertificates()
            .then((res) => {
                if (!active) return;
                setCertificates(res?.certificates?.data || []);
            })
            .catch((err) => {
                if (!active) return;
                setError(err.message || 'Failed to load certificates.');
            })
            .finally(() => {
                if (active) setLoading(false);
            });

        return () => {
            active = false;
        };
    }, []);

    const filteredCertificates = useMemo(() => {
        if (filter === 'all') return certificates;
        return certificates.filter((cert) => cert.type === filter);
    }, [certificates, filter]);

    return (
        <section id="certificates" className="relative py-24 border-t border-border bg-grid">
            <div className="max-w-6xl mx-auto px-6">
                <div className="mb-16 text-left">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-card/50 mb-6">
                        <span className="text-xs font-mono text-emerald-500">04 — Certificates</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2 typewriter-trigger">
                        Achievements & certifications
                    </h2>
                    <p className="text-sm text-muted-foreground max-w-2xl font-normal">
                        Competitions, training, and certifications I&apos;ve completed.
                    </p>
                </div>

                {/* Filter Buttons */}
                <div className="flex flex-wrap gap-2 mb-12" id="certificate-filters">
                    {FILTERS.map((item) => {
                        const isActive = filter === item.key;
                        return (
                            <button
                                key={item.key}
                                type="button"
                                data-filter={item.key}
                                onClick={() => {
                                    setFilter(item.key);
                                    setShowAll(false);
                                }}
                                className={`cert-filter-btn px-4 py-2 text-xs font-mono rounded-md border transition-all duration-300 ${
                                    isActive
                                        ? 'border-primary bg-primary text-primary-foreground'
                                        : 'border-border bg-card text-muted-foreground hover:text-foreground hover:bg-accent'
                                }`}
                            >
                                {item.label}
                            </button>
                        );
                    })}
                </div>

                {loading && (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" aria-busy="true" aria-label="Loading certificates">
                        {[1, 2, 3].map((n) => (
                            <div
                                key={n}
                                className="rounded-xl border border-border bg-card overflow-hidden flex flex-col justify-between h-full p-6 animate-pulse"
                            >
                                <div>
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="h-5 w-20 rounded bg-muted-foreground/15" />
                                        <div className="w-8 h-8 rounded-lg bg-muted-foreground/15" />
                                    </div>
                                    <div className="space-y-2 mb-3">
                                        <div className="h-4 w-full rounded bg-muted-foreground/20" />
                                        <div className="h-4 w-3/4 rounded bg-muted-foreground/20" />
                                    </div>
                                    <div className="h-3.5 w-1/2 rounded bg-muted-foreground/15 mb-4" />
                                </div>
                                <div className="pt-4 border-t border-border/80 mt-auto">
                                    <div className="h-3.5 w-28 rounded bg-muted-foreground/15" />
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {!loading && error && (
                    <div className="rounded-xl border border-border bg-card/50 p-6 text-sm text-muted-foreground">
                        Unable to load certificates: {error}
                    </div>
                )}

                {!loading && !error && filteredCertificates.length === 0 && (
                    <div className="rounded-xl border border-border bg-card/50 p-6 text-sm text-muted-foreground">
                        No certificates found.
                    </div>
                )}

                {!loading && !error && filteredCertificates.length > 0 && (
                    <>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" id="certificates-grid">
                            {(showAll ? filteredCertificates : filteredCertificates.slice(0, 6)).map((cert) => {
                            const isCompetition = cert.type === 'competition';
                            return (
                                <div
                                    key={cert.id}
                                    data-category={cert.type}
                                    className="cert-item group card-hover glow rounded-xl border border-border bg-card overflow-hidden flex flex-col justify-between transition-all duration-300 h-full p-6"
                                >
                                    <div>
                                        <div className="flex items-center justify-between mb-4">
                                            <span
                                                className={`px-2.5 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider ${
                                                    isCompetition
                                                        ? 'bg-amber-500/10 text-amber-500'
                                                        : 'bg-emerald-500/10 text-emerald-500'
                                                }`}
                                            >
                                                {isCompetition ? 'Competition' : 'Training'}
                                            </span>
                                            <div
                                                className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                                                    isCompetition ? 'bg-amber-500/10' : 'bg-emerald-500/10'
                                                }`}
                                            >
                                                {isCompetition ? (
                                                    <Award className="w-4 h-4 text-amber-500" strokeWidth="2" />
                                                ) : (
                                                    <GraduationCap
                                                        className="w-4 h-4 text-emerald-500"
                                                        strokeWidth="2"
                                                    />
                                                )}
                                            </div>
                                        </div>
                                        <h3 className="text-base font-semibold mb-2 group-hover:text-primary transition-colors">
                                            {cert.title}
                                        </h3>
                                        <p className="text-sm text-muted-foreground mb-4">
                                            {cert.issuer} · {formatMonthYear(cert.date)}
                                        </p>
                                    </div>
                                    <div className="pt-4 border-t border-border/80 mt-auto flex items-center justify-between">
                                        {cert.url ? (
                                            <a
                                                href={cert.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline"
                                            >
                                                View certificate
                                                <ExternalLink className="w-3.5 h-3.5" strokeWidth="2" />
                                            </a>
                                        ) : (
                                            <span className="text-xs text-muted-foreground italic">
                                                No link available
                                            </span>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                        </div>

                        {filteredCertificates.length > 6 && (
                            <div className="mt-12 flex justify-center">
                                <button
                                    type="button"
                                    onClick={() => setShowAll((prev) => !prev)}
                                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-border bg-card hover:bg-accent hover:text-primary text-sm font-medium transition-all duration-300 group shadow-sm"
                                >
                                    <span>
                                        {showAll
                                            ? 'Show less'
                                            : `View all certificates (${filteredCertificates.length})`}
                                    </span>
                                    {showAll ? (
                                        <ChevronUp className="w-4 h-4 text-primary" strokeWidth="2" />
                                    ) : (
                                        <ChevronDown className="w-4 h-4 text-primary" strokeWidth="2" />
                                    )}
                                </button>
                            </div>
                        )}
                    </>
                )}
            </div>
        </section>
    );
}
