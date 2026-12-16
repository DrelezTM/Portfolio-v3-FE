import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Briefcase, ExternalLink, FolderKanban, GraduationCap, Tag } from 'lucide-react';
import PublicLayout from '../components/PublicLayout';
import { api, formatMonthYear, getMediaUrl } from '../lib/api';

function GithubIcon() {
    return (
        <svg className="w-4 h-4 text-black dark:text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
        </svg>
    );
}

function formatRange(startDate, endDate) {
    const start = formatMonthYear(startDate);
    const end = endDate ? formatMonthYear(endDate) : 'Present';
    return `${start} - ${end}`;
}

export default function TagDetailPage() {
    const { slug } = useParams();
    const [tag, setTag] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        let active = true;
        setLoading(true);
        setError('');
        api.getTagBySlug(slug)
            .then((res) => {
                if (!active) return;
                setTag(res?.tag || null);
            })
            .catch((err) => {
                if (!active) return;
                setError(err.message || 'Tag not found.');
            })
            .finally(() => {
                if (active) setLoading(false);
            });

        return () => {
            active = false;
        };
    }, [slug]);

    const projects = tag?.projects || [];
    const journeys = tag?.journeys || [];

    return (
        <PublicLayout>
            <div className="max-w-6xl mx-auto px-6">
                <Link
                    to="/tags"
                    className="inline-flex items-center gap-2 h-9 px-4 rounded-md border border-input bg-background hover:bg-accent text-xs font-medium transition-colors mb-8"
                >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Back to tags
                </Link>

                {loading && (
                    <div className="space-y-8 animate-pulse" aria-busy="true">
                        <div className="space-y-3">
                            <div className="h-6 w-32 rounded-full bg-muted-foreground/15" />
                            <div className="h-10 w-56 rounded bg-muted-foreground/20" />
                            <div className="h-4 w-96 max-w-full rounded bg-muted-foreground/15" />
                        </div>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {[1, 2, 3].map((n) => (
                                <div key={n} className="rounded-xl border border-border bg-card h-72" />
                            ))}
                        </div>
                    </div>
                )}

                {!loading && error && (
                    <div className="rounded-xl border border-border bg-card/60 p-8 text-center text-sm text-muted-foreground">
                        {error}
                    </div>
                )}

                {!loading && !error && tag && (
                    <>
                        {/* Tag Header */}
                        <div className="mb-12">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-card/50 mb-4">
                                <Tag className="w-3.5 h-3.5 text-emerald-500" />
                                <span className="text-xs font-mono text-emerald-500">Tag · #{tag.slug}</span>
                            </div>
                            <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">{tag.name}</h1>
                            {tag.description && (
                                <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
                                    {tag.description}
                                </p>
                            )}
                        </div>

                        {/* Related Projects */}
                        <section className="mb-16">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-xl font-semibold flex items-center gap-2">
                                    <FolderKanban className="w-5 h-5 text-emerald-500" />
                                    Related Projects ({projects.length})
                                </h2>
                            </div>

                            {projects.length === 0 ? (
                                <div className="rounded-xl border border-border bg-card/50 p-6 text-sm text-muted-foreground">
                                    No projects linked to this tag yet.
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {projects.map((project) => {
                                        const hasDualGithub = Boolean(project.github && project.github2);
                                        const thumbnailUrl = getMediaUrl(project.thumbnail) || '/assets/dummy/screen.webp';

                                        return (
                                            <div
                                                key={project.id}
                                                className="group card-hover glow rounded-xl border border-border bg-card overflow-hidden flex flex-col md:flex-row w-full"
                                            >
                                                <div className="aspect-video md:aspect-auto md:w-72 lg:w-80 shrink-0 relative overflow-hidden bg-muted/30">
                                                    <img
                                                        src={thumbnailUrl}
                                                        alt={project.name}
                                                        onError={(e) => {
                                                            e.currentTarget.onerror = null;
                                                            e.currentTarget.src = '/assets/dummy/screen.webp';
                                                        }}
                                                        className="w-full h-full object-cover scale-[1.01] group-hover:scale-105 transition-transform duration-500"
                                                    />
                                                </div>
                                                <div className="p-6 flex flex-col flex-1 min-w-0">
                                                    <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                                                        {project.name}
                                                    </h3>
                                                    {project.description && (
                                                        <p className="text-sm text-muted-foreground mb-4">
                                                            {project.description}
                                                        </p>
                                                    )}
                                                    {project.tags?.length > 0 && (
                                                        <div className="flex flex-wrap gap-2 mb-4">
                                                            {project.tags.map((t) => (
                                                                <Link
                                                                    key={t.id}
                                                                    to={`/tags/${t.slug}`}
                                                                    className={`px-2 py-0.5 rounded text-xs font-mono transition-colors ${
                                                                        t.slug === tag.slug
                                                                            ? 'bg-emerald-500/20 text-emerald-500 border border-emerald-500/40'
                                                                            : 'bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20'
                                                                    }`}
                                                                >
                                                                    {t.name}
                                                                </Link>
                                                            ))}
                                                        </div>
                                                    )}
                                                    <div className="flex items-center justify-between border-t border-border/80 pt-4 text-xs mt-auto gap-3 flex-wrap">
                                                        <div className="flex items-center gap-3 flex-wrap">
                                                            {project.github ? (
                                                                <a
                                                                    href={project.github}
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                    className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors"
                                                                >
                                                                    <GithubIcon />
                                                                    {hasDualGithub ? 'GitHub BE' : 'GitHub Repo'}
                                                                </a>
                                                            ) : (
                                                                !project.github2 && (
                                                                    <span className="text-muted-foreground italic">
                                                                        No Repository
                                                                    </span>
                                                                )
                                                            )}
                                                            {project.github2 && (
                                                                <a
                                                                    href={project.github2}
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                    className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors"
                                                                >
                                                                    <GithubIcon />
                                                                    {hasDualGithub ? 'GitHub FE' : 'GitHub Repo'}
                                                                </a>
                                                            )}
                                                        </div>

                                                        {project.url ? (
                                                            <a
                                                                href={project.url}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="inline-flex items-center gap-1.5 text-primary hover:underline shrink-0"
                                                            >
                                                                Live Demo
                                                                <ExternalLink className="w-3.5 h-3.5" strokeWidth="2" />
                                                            </a>
                                                        ) : (
                                                            <span className="text-muted-foreground italic shrink-0">
                                                                No Live Demo
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </section>

                        {/* Related Journeys */}
                        <section>
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-xl font-semibold flex items-center gap-2">
                                    <Briefcase className="w-5 h-5 text-emerald-500" />
                                    Related Journeys ({journeys.length})
                                </h2>
                            </div>

                            {journeys.length === 0 ? (
                                <div className="rounded-xl border border-border bg-card/50 p-6 text-sm text-muted-foreground">
                                    No journeys linked to this tag yet.
                                </div>
                            ) : (
                                <div className="grid md:grid-cols-2 gap-6">
                                    {journeys.map((item) => {
                                        const isEducation = item.type === 'education';
                                        return (
                                            <div
                                                key={item.id}
                                                className="rounded-xl border border-border bg-card p-6 card-hover glow flex flex-col justify-between"
                                            >
                                                <div>
                                                    <div className="flex items-center justify-between gap-2 mb-3">
                                                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[10px] font-mono uppercase bg-emerald-500/10 text-emerald-500">
                                                            {isEducation ? (
                                                                <GraduationCap className="w-3 h-3" />
                                                            ) : (
                                                                <Briefcase className="w-3 h-3" />
                                                            )}
                                                            {item.type}
                                                        </span>
                                                        <span className="text-xs font-mono text-muted-foreground">
                                                            {formatRange(item.start_date, item.end_date)}
                                                        </span>
                                                    </div>

                                                    <h3 className="text-lg font-semibold">{item.title}</h3>
                                                    <p className="text-sm font-medium text-primary mt-0.5">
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
                                                </div>

                                                {item.tags?.length > 0 && (
                                                    <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-border/80">
                                                        {item.tags.map((t) => (
                                                            <Link
                                                                key={t.id}
                                                                to={`/tags/${t.slug}`}
                                                                className={`px-2 py-0.5 rounded text-[10px] font-mono transition-colors ${
                                                                    t.slug === tag.slug
                                                                        ? 'bg-emerald-500/20 text-emerald-500 border border-emerald-500/40'
                                                                        : 'bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20'
                                                                }`}
                                                            >
                                                                {t.name}
                                                            </Link>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </section>
                    </>
                )}
            </div>
        </PublicLayout>
    );
}
