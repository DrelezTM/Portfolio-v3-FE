import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import { api, getMediaUrl } from '../lib/api';

function GithubIcon() {
    return (
        <svg className="w-4 h-4 text-black dark:text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
        </svg>
    );
}

export default function Projects() {
    const [projects, setProjects] = useState([]);
    const [showAll, setShowAll] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let active = true;
        api.getProjects()
            .then((res) => {
                if (!active) return;
                setProjects(res?.projects?.data || []);
            })
            .catch((err) => {
                if (!active) return;
                setError(err.message || 'Failed to load projects.');
            })
            .finally(() => {
                if (active) setLoading(false);
            });

        return () => {
            active = false;
        };
    }, []);

    return (
        <section id="projects" className="relative py-24 bg-grid">
            <div className="max-w-6xl mx-auto px-6">
                <div className="mb-12 text-left">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-card/50 mb-6">
                        <span className="text-xs font-mono text-emerald-500">02 — Projects</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2 typewriter-trigger">
                        Selected work
                    </h2>
                    <p className="text-sm text-muted-foreground max-w-2xl">
                        A few recent projects — from full-stack apps to internal systems.
                    </p>
                </div>

                {loading && (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" aria-busy="true" aria-label="Loading projects">
                        {[1, 2, 3].map((n) => (
                            <div
                                key={n}
                                className="rounded-xl border border-border bg-card overflow-hidden flex flex-col h-full w-full animate-pulse"
                            >
                                <div className="aspect-video bg-muted-foreground/15" />
                                <div className="p-6 flex flex-col flex-1">
                                    <div className="h-5 w-2/3 rounded bg-muted-foreground/20 mb-3" />
                                    <div className="space-y-2 mb-4">
                                        <div className="h-3.5 w-full rounded bg-muted-foreground/15" />
                                        <div className="h-3.5 w-5/6 rounded bg-muted-foreground/15" />
                                    </div>
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        <div className="h-5 w-16 rounded bg-muted-foreground/15" />
                                        <div className="h-5 w-20 rounded bg-muted-foreground/15" />
                                        <div className="h-5 w-14 rounded bg-muted-foreground/15" />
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
                        Unable to load projects: {error}
                    </div>
                )}

                {!loading && !error && projects.length === 0 && (
                    <div className="rounded-xl border border-border bg-card/50 p-6 text-sm text-muted-foreground">
                        No projects available yet.
                    </div>
                )}

                {!loading && !error && projects.length > 0 && (
                    <>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {(showAll ? projects : projects.slice(0, 3)).map((project) => {
                            const hasDualGithub = Boolean(project.github && project.github2);
                            const thumbnailUrl = getMediaUrl(project.thumbnail) || '/assets/dummy/screen.webp';

                            return (
                                <div
                                    key={project.id}
                                    className="group card-hover glow rounded-xl border border-border bg-card overflow-hidden flex flex-col h-full w-full"
                                >
                                    <div className="aspect-video relative overflow-hidden bg-muted/30">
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
                                    <div className="p-6 flex flex-col flex-1">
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
                                                {project.tags.map((tag) => (
                                                    <Link
                                                        key={tag.id}
                                                        to={`/tags/${tag.slug}`}
                                                        className="px-2 py-0.5 rounded text-xs font-mono bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20 transition-colors"
                                                    >
                                                        {tag.name}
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
                                                        <span className="text-muted-foreground italic">No Repository</span>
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
                                                <span className="text-muted-foreground italic shrink-0">No Live Demo</span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                        </div>

                        {projects.length > 3 && (
                            <div className="mt-12 flex justify-center">
                                <button
                                    type="button"
                                    onClick={() => setShowAll((prev) => !prev)}
                                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-border bg-card hover:bg-accent hover:text-primary text-sm font-medium transition-all duration-300 group shadow-sm"
                                >
                                    <span>
                                        {showAll
                                            ? 'Show less'
                                            : `View all projects (${projects.length})`}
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
