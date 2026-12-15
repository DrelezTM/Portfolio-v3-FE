import { useEffect, useState } from 'react';
import { api, getMediaUrl } from '../lib/api';

export default function Skills() {
    const [groups, setGroups] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let active = true;
        api.getSkills()
            .then((res) => {
                if (!active) return;
                setGroups(res?.skills?.data || []);
            })
            .catch((err) => {
                if (!active) return;
                setError(err.message || 'Failed to load skills.');
            })
            .finally(() => {
                if (active) setLoading(false);
            });

        return () => {
            active = false;
        };
    }, []);

    const visibleGroups = groups.filter((group) => (group.items || []).length > 0);

    return (
        <section id="skills" className="relative py-24 border-t border-b border-border bg-card/20">
            <div className="max-w-6xl mx-auto px-6">
                <div className="mb-16 text-left">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-card/50 mb-6">
                        <span className="text-xs font-mono text-emerald-500">01 — Skills</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2 typewriter-trigger">
                        Technologies I use
                    </h2>
                    <p className="text-sm text-muted-foreground max-w-2xl">
                        Tools and technologies for building performant, maintainable web applications.
                    </p>
                </div>

                {loading && (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" aria-busy="true" aria-label="Loading skills">
                        {[1, 2, 3].map((n) => (
                            <div
                                key={n}
                                className="rounded-2xl border border-border bg-card/50 overflow-hidden flex flex-col h-full animate-pulse"
                            >
                                <div className="relative flex items-center justify-center px-4 py-3.5 border-b border-border bg-zinc-200 dark:bg-muted/40">
                                    <div className="absolute left-4 flex items-center gap-1.5">
                                        <div className="w-3 h-3 rounded-full bg-muted-foreground/20" />
                                        <div className="w-3 h-3 rounded-full bg-muted-foreground/20" />
                                        <div className="w-3 h-3 rounded-full bg-muted-foreground/20" />
                                    </div>
                                    <div className="h-4 w-28 rounded bg-muted-foreground/20" />
                                </div>
                                <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-3 content-start flex-1">
                                    {[1, 2, 3, 4].map((i) => (
                                        <div
                                            key={i}
                                            className="flex items-center gap-3 p-2.5 rounded-lg border border-border/80 bg-card/30"
                                        >
                                            <div className="w-5 h-5 rounded bg-muted-foreground/20 shrink-0" />
                                            <div className="h-3.5 w-20 rounded bg-muted-foreground/20" />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {!loading && error && (
                    <div className="rounded-xl border border-border bg-card/50 p-6 text-sm text-muted-foreground">
                        Unable to load skills: {error}
                    </div>
                )}

                {!loading && !error && visibleGroups.length === 0 && (
                    <div className="rounded-xl border border-border bg-card/50 p-6 text-sm text-muted-foreground">
                        No technologies available yet.
                    </div>
                )}

                {!loading && !error && visibleGroups.length > 0 && (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {visibleGroups.map((group) => (
                            <div
                                key={group.id}
                                className="rounded-2xl border border-border bg-card/50 card-hover overflow-hidden flex flex-col h-full"
                            >
                                <div className="relative flex items-center justify-center px-4 py-3.5 border-b border-border bg-zinc-200 dark:bg-muted/40">
                                    <div className="absolute left-4 flex items-center gap-1.5">
                                        <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                                        <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                                        <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
                                    </div>
                                    <h3 className="font-mono text-sm font-semibold text-foreground">
                                        {group.name}
                                    </h3>
                                </div>
                                <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-3 content-start flex-1">
                                    {(group.items || []).map((item) => (
                                        <div
                                            key={item.id}
                                            className="flex items-center gap-3 p-2.5 rounded-lg border border-border/80 bg-card/30 hover:bg-card/80 transition-colors"
                                        >
                                            {item.icon && (
                                                <img
                                                    width="20px"
                                                    src={getMediaUrl(item.icon)}
                                                    alt={item.name}
                                                    className="w-5 h-5 object-contain"
                                                />
                                            )}
                                            <span className="font-mono text-xs font-medium">{item.name}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}
