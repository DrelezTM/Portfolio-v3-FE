import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Pencil, Plus, RefreshCw, Trash2 } from 'lucide-react';
import { api, getMediaUrl } from '../../../lib/api';
import { PageHeader, TableSkeleton } from '../../../components/dashboard/ui';
import Pagination from '../../../components/dashboard/Pagination';

const PER_PAGE = 10;

export default function SkillIndex() {
    const [groups, setGroups] = useState([]);
    const [meta, setMeta] = useState(null);
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const loadItems = useCallback(async (targetPage = page) => {
        setLoading(true);
        setError('');
        try {
            const res = await api.getSkills({ page: targetPage, limit: PER_PAGE });
            setGroups(res?.skills?.data || []);
            setMeta(res?.skills || null);
        } catch (err) {
            setError(err.message || 'Failed to load skills.');
        } finally {
            setLoading(false);
        }
    }, [page]);

    useEffect(() => {
        loadItems(page);
    }, [loadItems, page]);

    const handleDeleteGroup = async (id) => {
        if (!window.confirm('Delete this skill group and all its items?')) return;
        try {
            await api.deleteSkillGroup(id);
            if (groups.length === 1 && page > 1) setPage((p) => p - 1);
            else loadItems(page);
        } catch (err) {
            setError(err.message || 'Failed to delete skill group.');
        }
    };

    const handleDeleteItem = async (id) => {
        if (!window.confirm('Delete this skill item?')) return;
        try {
            await api.deleteSkillItem(id);
            loadItems(page);
        } catch (err) {
            setError(err.message || 'Failed to delete skill item.');
        }
    };

    return (
        <div>
            <PageHeader badge="Dashboard — Skills" title="Manage Skills">
                <button
                    type="button"
                    onClick={() => loadItems(page)}
                    className="inline-flex items-center gap-1.5 h-9 px-3 rounded-md border border-border bg-card text-xs font-mono text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
                >
                    <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                    Refresh
                </button>
                <Link
                    to="/dashboard/skills/groups/create"
                    className="inline-flex items-center gap-1.5 h-9 px-3 rounded-md border border-border bg-card text-xs font-medium hover:bg-accent transition-colors"
                >
                    <Plus className="w-3.5 h-3.5" />
                    Group
                </Link>
                <Link
                    to="/dashboard/skills/items/create"
                    className="inline-flex items-center gap-1.5 h-9 px-4 rounded-md bg-primary text-primary-foreground text-xs font-medium hover:bg-primary/90 transition-colors"
                >
                    <Plus className="w-3.5 h-3.5" />
                    Skill Item
                </Link>
            </PageHeader>

            {error && (
                <div className="mb-6 rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-xs font-mono text-destructive dark:text-red-400">
                    {error}
                </div>
            )}

            {loading ? (
                <TableSkeleton />
            ) : groups.length === 0 ? (
                <div className="rounded-xl border border-border bg-card/50 p-8 text-center text-sm text-muted-foreground">
                    No skill groups found yet.
                </div>
            ) : (
                <div className="grid md:grid-cols-2 gap-6">
                    {groups.map((group) => (
                        <div
                            key={group.id}
                            className="rounded-2xl border border-border bg-card/60 overflow-hidden flex flex-col"
                        >
                            <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-zinc-200 dark:bg-muted/40">
                                <div className="flex items-center gap-2">
                                    <div className="flex items-center gap-1">
                                        <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                                        <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                                        <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                                    </div>
                                    <h3 className="font-mono text-xs font-semibold ml-1">{group.name}</h3>
                                </div>
                                <div className="flex items-center gap-1">
                                    <Link
                                        to={`/dashboard/skills/groups/${group.id}/edit`}
                                        state={{ item: group }}
                                        className="p-1.5 rounded hover:bg-accent text-muted-foreground hover:text-foreground"
                                        aria-label="Edit group"
                                    >
                                        <Pencil className="w-3.5 h-3.5" />
                                    </Link>
                                    <button
                                        type="button"
                                        onClick={() => handleDeleteGroup(group.id)}
                                        className="p-1.5 rounded hover:bg-accent text-muted-foreground hover:text-red-500"
                                        aria-label="Delete group"
                                    >
                                        <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>
                            <div className="p-4 space-y-2 flex-1">
                                {(group.items || []).length === 0 ? (
                                    <p className="text-xs font-mono text-muted-foreground">No items in this group.</p>
                                ) : (
                                    group.items.map((skill) => (
                                        <div
                                            key={skill.id}
                                            className="flex items-center justify-between p-2.5 rounded-lg border border-border/80 bg-card/40"
                                        >
                                            <div className="flex items-center gap-2.5">
                                                {skill.icon && (
                                                    <img
                                                        src={getMediaUrl(skill.icon)}
                                                        alt={skill.name}
                                                        className="w-5 h-5 object-contain"
                                                    />
                                                )}
                                                <span className="font-mono text-xs font-medium">{skill.name}</span>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <Link
                                                    to={`/dashboard/skills/items/${skill.id}/edit`}
                                                    state={{ item: skill }}
                                                    className="p-1 rounded hover:bg-accent text-muted-foreground hover:text-foreground"
                                                    aria-label="Edit skill item"
                                                >
                                                    <Pencil className="w-3.5 h-3.5" />
                                                </Link>
                                                <button
                                                    type="button"
                                                    onClick={() => handleDeleteItem(skill.id)}
                                                    className="p-1 rounded hover:bg-accent text-muted-foreground hover:text-red-500"
                                                    aria-label="Delete skill item"
                                                >
                                                    <Trash2 className="w-3.5 h-3.5" />
                                                </button>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {!loading && <Pagination meta={meta} onPageChange={setPage} />}
        </div>
    );
}
