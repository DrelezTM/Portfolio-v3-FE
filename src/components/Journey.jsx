import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, GraduationCap } from 'lucide-react';
import { api, formatMonthYear } from '../lib/api';

function formatRange(startDate, endDate) {
    const start = formatMonthYear(startDate);
    const end = endDate ? formatMonthYear(endDate) : 'Present';
    return `${start} - ${end}`;
}

export default function Journey() {
    const [experience, setExperience] = useState([]);
    const [education, setEducation] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let active = true;
        api.getJourneys()
            .then((res) => {
                if (!active) return;
                setExperience(res?.journeys?.experience || []);
                setEducation(res?.journeys?.education || []);
            })
            .catch((err) => {
                if (!active) return;
                setError(err.message || 'Failed to load journey.');
            })
            .finally(() => {
                if (active) setLoading(false);
            });

        return () => {
            active = false;
        };
    }, []);

    return (
        <section id="journey" className="relative py-24 border-t border-border bg-card/20">
            <div className="max-w-6xl mx-auto px-6">
                <div className="mb-16 text-left">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-card/50 mb-6">
                        <span className="text-xs font-mono text-emerald-500">03 — Journey</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2 typewriter-trigger">
                        My journey
                    </h2>
                    <p className="text-sm text-muted-foreground max-w-2xl">
                        Work experience and education — where I&apos;ve grown and learned.
                    </p>
                </div>

                {loading && (
                    <div className="grid md:grid-cols-2 gap-16 animate-pulse" aria-busy="true" aria-label="Loading journey">
                        {[1, 2].map((col) => (
                            <div key={col}>
                                <div className="flex items-center gap-2 mb-8">
                                    <div className="w-5 h-5 rounded bg-muted-foreground/20" />
                                    <div className="h-6 w-28 rounded bg-muted-foreground/20" />
                                </div>
                                <div className="relative border-l border-border pl-6 ml-3 space-y-12">
                                    {[1, 2].map((item) => (
                                        <div key={item} className="relative">
                                            <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-2 border-muted-foreground/30 bg-background" />
                                            <div className="h-3 w-32 rounded bg-muted-foreground/15 mb-2" />
                                            <div className="h-5 w-3/4 rounded bg-muted-foreground/20 mb-2" />
                                            <div className="h-3.5 w-1/2 rounded bg-muted-foreground/15 mb-3" />
                                            <div className="space-y-2">
                                                <div className="h-3.5 w-full rounded bg-muted-foreground/15" />
                                                <div className="h-3.5 w-4/5 rounded bg-muted-foreground/15" />
                                            </div>
                                            <div className="flex flex-wrap gap-1.5 mt-4">
                                                <div className="h-4 w-16 rounded bg-muted-foreground/15" />
                                                <div className="h-4 w-20 rounded bg-muted-foreground/15" />
                                                <div className="h-4 w-14 rounded bg-muted-foreground/15" />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {!loading && error && (
                    <div className="rounded-xl border border-border bg-card/50 p-6 text-sm text-muted-foreground">
                        Unable to load journey: {error}
                    </div>
                )}

                {!loading && !error && (
                    <div className="grid md:grid-cols-2 gap-16">
                        {/* Experience Column */}
                        <div>
                            <h3 className="text-xl font-semibold mb-8 flex items-center gap-2 text-foreground">
                                <Briefcase className="w-5 h-5 text-emerald-500" strokeWidth="2" />
                                Experience
                            </h3>

                            {experience.length === 0 ? (
                                <p className="text-sm text-muted-foreground">No experience entries yet.</p>
                            ) : (
                                <div className="relative border-l border-border pl-6 ml-3 space-y-12">
                                    {experience.map((item) => (
                                        <div key={item.id} className="relative">
                                            <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-2 border-emerald-500 bg-background flex items-center justify-center">
                                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                            </div>
                                            <span className="text-xs text-muted-foreground font-mono">
                                                {formatRange(item.start_date, item.end_date)}
                                            </span>
                                            <h4 className="text-lg font-semibold mt-1">{item.title}</h4>
                                            <p className="text-sm font-medium text-primary">
                                                {item.organization}
                                                {item.employement_type ? ` · ${item.employement_type}` : ''}
                                            </p>
                                            {item.location && (
                                                <p className="text-xs text-muted-foreground/80 mt-0.5">
                                                    {item.location}
                                                </p>
                                            )}
                                            {item.description && (
                                                <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
                                                    {item.description}
                                                </p>
                                            )}
                                            {item.tags?.length > 0 && (
                                                <div className="flex flex-wrap gap-1.5 mt-4">
                                                    {item.tags.map((tag) => (
                                                        <Link
                                                            key={tag.id}
                                                            to={`/tags/${tag.slug}`}
                                                            className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20 transition-colors"
                                                        >
                                                            {tag.name}
                                                        </Link>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Education Column */}
                        <div>
                            <h3 className="text-xl font-semibold mb-8 flex items-center gap-2 text-foreground">
                                <GraduationCap className="w-6 h-6 text-emerald-500" strokeWidth="2" />
                                Education
                            </h3>

                            {education.length === 0 ? (
                                <p className="text-sm text-muted-foreground">No education entries yet.</p>
                            ) : (
                                <div className="relative border-l border-border pl-6 ml-3 space-y-12">
                                    {education.map((item) => (
                                        <div key={item.id} className="relative">
                                            <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-2 border-emerald-500 bg-background flex items-center justify-center">
                                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                            </div>
                                            <span className="text-xs text-muted-foreground font-mono">
                                                {formatRange(item.start_date, item.end_date)}
                                            </span>
                                            <h4 className="text-lg font-semibold mt-1">{item.organization}</h4>
                                            <p className="text-sm text-primary">{item.title}</p>
                                            {item.description && (
                                                <p className="text-xs text-muted-foreground mt-1 font-mono text-[11px]">
                                                    {item.description}
                                                </p>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}
