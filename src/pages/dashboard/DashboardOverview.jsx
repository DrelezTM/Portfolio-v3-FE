import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    Award,
    Briefcase,
    FileText,
    FolderKanban,
    Hash,
    Layers,
    MessageSquare,
    RefreshCw,
    Users,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../lib/api';
import { PageHeader } from '../../components/dashboard/ui';

export default function DashboardOverview() {
    const { user, isAdmin } = useAuth();
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const loadStats = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const calls = [api.getPosts(), api.getCategories(), api.getComments()];
            if (isAdmin) {
                calls.push(
                    api.getProjects(),
                    api.getJourneys(),
                    api.getCertificates(),
                    api.getSkills(),
                    api.getUsers()
                );
            }

            const [postsRes, categoriesRes, commentsRes, projectsRes, journeysRes, certsRes, skillsRes, usersRes] =
                await Promise.all(calls);

            const journeyCount =
                (journeysRes?.journeys?.experience?.length || 0) +
                (journeysRes?.journeys?.education?.length || 0);

            setStats({
                posts: postsRes?.articles?.total ?? postsRes?.articles?.data?.length ?? 0,
                categories: categoriesRes?.categories?.total ?? categoriesRes?.categories?.data?.length ?? 0,
                comments: commentsRes?.comments?.total ?? commentsRes?.comments?.data?.length ?? 0,
                ...(isAdmin
                    ? {
                          projects: projectsRes?.projects?.total ?? projectsRes?.projects?.data?.length ?? 0,
                          journeys: journeyCount,
                          certificates: certsRes?.certificates?.total ?? certsRes?.certificates?.data?.length ?? 0,
                          skills: skillsRes?.skills?.total ?? skillsRes?.skills?.data?.length ?? 0,
                          users: usersRes?.users?.total ?? usersRes?.users?.data?.length ?? 0,
                      }
                    : {}),
            });
        } catch (err) {
            setError(err.message || 'Failed to load dashboard overview.');
        } finally {
            setLoading(false);
        }
    }, [isAdmin]);

    useEffect(() => {
        loadStats();
    }, [loadStats]);

    const cards = [
        { to: '/dashboard/articles', label: 'Articles', value: stats?.posts ?? 0, icon: FileText },
        { to: '/dashboard/categories', label: 'Categories', value: stats?.categories ?? 0, icon: Layers },
        { to: '/dashboard/comments', label: 'Comments', value: stats?.comments ?? 0, icon: MessageSquare },
        ...(isAdmin
            ? [
                  { to: '/dashboard/projects', label: 'Projects', value: stats?.projects ?? 0, icon: FolderKanban },
                  { to: '/dashboard/journeys', label: 'Journeys', value: stats?.journeys ?? 0, icon: Briefcase },
                  { to: '/dashboard/certificates', label: 'Certificates', value: stats?.certificates ?? 0, icon: Award },
                  { to: '/dashboard/skills', label: 'Skill Groups', value: stats?.skills ?? 0, icon: Hash },
                  { to: '/dashboard/users', label: 'Users', value: stats?.users ?? 0, icon: Users },
              ]
            : []),
    ];

    return (
        <div>
            <PageHeader badge="Dashboard — Overview" title={`Welcome, ${user?.fullname}!`}>
                <button
                    type="button"
                    onClick={loadStats}
                    className="inline-flex items-center gap-1.5 h-9 px-3 rounded-md border border-border bg-card text-xs font-mono text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
                >
                    <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                    Refresh
                </button>
            </PageHeader>

            {error && (
                <div className="mb-6 rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-xs font-mono text-destructive dark:text-red-400">
                    {error}
                </div>
            )}

            {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 animate-pulse">
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                        <div key={n} className="rounded-xl border border-border bg-card/60 p-6 h-28" />
                    ))}
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {cards.map((card) => {
                        const Icon = card.icon;
                        return (
                            <Link
                                key={card.to}
                                to={card.to}
                                className="text-left group p-6 rounded-xl border border-border bg-card card-hover glow flex flex-col justify-between transition-all"
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-500 group-hover:bg-emerald-500/20 transition-colors">
                                        <Icon className="w-5 h-5" />
                                    </div>
                                    <span className="text-xs font-mono text-muted-foreground group-hover:text-primary transition-colors">
                                        Manage →
                                    </span>
                                </div>
                                <div>
                                    <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
                                        {card.label}
                                    </p>
                                    <p className="text-3xl font-bold mt-1">{card.value}</p>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
