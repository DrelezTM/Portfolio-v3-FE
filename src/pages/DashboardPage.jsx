import { useCallback, useEffect, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import {
    Award,
    Briefcase,
    CheckCircle2,
    Code2,
    ExternalLink,
    FileText,
    FolderKanban,
    Hash,
    Layers,
    LayoutDashboard,
    Loader2,
    LogOut,
    Menu,
    MessageSquare,
    Moon,
    Pencil,
    Plus,
    RefreshCw,
    Sun,
    Tag,
    Trash2,
    Users,
    X,
    XCircle,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../hooks/useTheme';
import { api, formatDate, formatMonthYear, getMediaUrl, slugify } from '../lib/api';
import DashboardModal from '../components/dashboard/DashboardModal';

const INPUT_CLASS =
    'w-full h-10 px-3 rounded-md border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-ring transition-shadow';
const TEXTAREA_CLASS =
    'w-full p-3 rounded-md border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-ring transition-shadow min-h-[100px]';

function Field({ label, error, hint, children }) {
    return (
        <div className="space-y-1.5">
            <label className="block text-xs font-mono text-muted-foreground uppercase tracking-wider">
                {label}
            </label>
            {children}
            {hint && <p className="text-[11px] font-mono text-muted-foreground/80">{hint}</p>}
            {error && <p className="text-xs font-mono text-red-500">{Array.isArray(error) ? error[0] : error}</p>}
        </div>
    );
}

function TableSkeleton({ rows = 4 }) {
    return (
        <div className="space-y-3 animate-pulse" aria-busy="true">
            {Array.from({ length: rows }).map((_, i) => (
                <div
                    key={i}
                    className="rounded-xl border border-border bg-card/60 p-4 flex items-center justify-between gap-4"
                >
                    <div className="space-y-2 flex-1">
                        <div className="h-4 w-1/3 rounded bg-muted-foreground/20" />
                        <div className="h-3 w-1/2 rounded bg-muted-foreground/15" />
                    </div>
                    <div className="flex gap-2">
                        <div className="h-8 w-8 rounded-md bg-muted-foreground/15" />
                        <div className="h-8 w-8 rounded-md bg-muted-foreground/15" />
                    </div>
                </div>
            ))}
        </div>
    );
}

export default function DashboardPage() {
    const navigate = useNavigate();
    const { user, isAuthenticated, isAdmin, initializing, logout } = useAuth();
    const { isDark, toggleTheme } = useTheme();

    const [activeTab, setActiveTab] = useState('overview');
    const [sidebarOpen, setSidebarOpen] = useState(false);

    // Data states
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [items, setItems] = useState([]);
    const [auxData, setAuxData] = useState({ categories: [], technologies: [], tags: [], skillGroups: [] });
    const [stats, setStats] = useState(null);

    // Modal / form states
    const [modalOpen, setModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState('create'); // 'create' | 'edit'
    const [modalEntity, setModalEntity] = useState(''); // for skills tab: 'skillGroup' | 'skillItem'
    const [editingItem, setEditingItem] = useState(null);
    const [formData, setFormData] = useState({});
    const [fileData, setFileData] = useState({});
    const [submitting, setSubmitting] = useState(false);
    const [formError, setFormError] = useState('');
    const [fieldErrors, setFieldErrors] = useState({});

    const navItems = [
        { key: 'overview', label: 'Overview', icon: LayoutDashboard },
        { key: 'posts', label: 'Articles', icon: FileText },
        { key: 'projects', label: 'Projects', icon: FolderKanban },
        { key: 'journeys', label: 'Journeys', icon: Briefcase },
        { key: 'certificates', label: 'Certificates', icon: Award },
        { key: 'categories', label: 'Categories', icon: Layers },
        { key: 'tags', label: 'Tags', icon: Tag },
        { key: 'technologies', label: 'Technologies', icon: Code2 },
        { key: 'comments', label: 'Comments', icon: MessageSquare },
        ...(isAdmin
            ? [
                  { key: 'skills', label: 'Skills', icon: Hash, adminOnly: true },
                  { key: 'users', label: 'Users', icon: Users, adminOnly: true },
              ]
            : []),
    ];

    const loadTabData = useCallback(async (tab) => {
        setLoading(true);
        setError('');
        try {
            if (tab === 'overview') {
                const calls = [
                    api.getPosts(),
                    api.getProjects(),
                    api.getJourneys(),
                    api.getCertificates(),
                    api.getComments(),
                ];
                if (isAdmin) {
                    calls.push(api.getSkills(), api.getUsers());
                }
                const results = await Promise.all(calls);
                const [postsRes, projectsRes, journeysRes, certsRes, commentsRes, skillsRes, usersRes] = results;
                const journeyCount =
                    (journeysRes?.journeys?.experience?.length || 0) +
                    (journeysRes?.journeys?.education?.length || 0);
                setStats({
                    posts: postsRes?.articles?.total ?? postsRes?.articles?.data?.length ?? 0,
                    projects: projectsRes?.projects?.total ?? projectsRes?.projects?.data?.length ?? 0,
                    journeys: journeyCount,
                    certificates: certsRes?.certificates?.total ?? certsRes?.certificates?.data?.length ?? 0,
                    comments: commentsRes?.comments?.total ?? commentsRes?.comments?.data?.length ?? 0,
                    ...(isAdmin
                        ? {
                              skills: skillsRes?.skills?.total ?? skillsRes?.skills?.data?.length ?? 0,
                              users: usersRes?.users?.total ?? usersRes?.users?.data?.length ?? 0,
                          }
                        : {}),
                });
            } else if (tab === 'posts') {
                const [postsRes, catsRes] = await Promise.all([api.getPosts(), api.getCategories()]);
                setItems(postsRes?.articles?.data || []);
                setAuxData((prev) => ({ ...prev, categories: catsRes?.categories?.data || [] }));
            } else if (tab === 'projects') {
                const [projRes, techRes] = await Promise.all([api.getProjects(), api.getTechnologies()]);
                setItems(projRes?.projects?.data || []);
                setAuxData((prev) => ({ ...prev, technologies: techRes?.technologies?.data || [] }));
            } else if (tab === 'journeys') {
                const [journeyRes, tagsRes] = await Promise.all([api.getJourneys(), api.getTags()]);
                const combined = [
                    ...(journeyRes?.journeys?.experience || []),
                    ...(journeyRes?.journeys?.education || []),
                ];
                setItems(combined);
                setAuxData((prev) => ({ ...prev, tags: tagsRes?.tags?.data || [] }));
            } else if (tab === 'certificates') {
                const res = await api.getCertificates();
                setItems(res?.certificates?.data || []);
            } else if (tab === 'categories') {
                const res = await api.getCategories();
                setItems(res?.categories?.data || []);
            } else if (tab === 'tags') {
                const res = await api.getTags();
                setItems(res?.tags?.data || []);
            } else if (tab === 'technologies') {
                const res = await api.getTechnologies();
                setItems(res?.technologies?.data || []);
            } else if (tab === 'comments') {
                const res = await api.getComments();
                setItems(res?.comments?.data || []);
            } else if (tab === 'skills') {
                const res = await api.getSkills();
                const groups = res?.skills?.data || [];
                setItems(groups);
                setAuxData((prev) => ({ ...prev, skillGroups: groups }));
            } else if (tab === 'users') {
                const res = await api.getUsers();
                setItems(res?.users?.data || []);
            }
        } catch (err) {
            setError(err.message || 'Failed to load data.');
        } finally {
            setLoading(false);
        }
    }, [isAdmin]);

    useEffect(() => {
        if (isAuthenticated) {
            loadTabData(activeTab);
        }
    }, [activeTab, isAuthenticated, loadTabData]);

    const handleLogout = async () => {
        await logout();
        navigate('/login', { replace: true });
    };

    const openCreateModal = (entity = activeTab) => {
        setModalMode('create');
        setModalEntity(entity);
        setEditingItem(null);
        setFormError('');
        setFieldErrors({});
        setFileData({});

        if (entity === 'posts') {
            setFormData({ title: '', slug: '', description: '', content: '', category_id: '', status: 'published' });
        } else if (entity === 'projects') {
            setFormData({ name: '', description: '', github: '', github2: '', url: '', technology_ids: [] });
        } else if (entity === 'journeys') {
            setFormData({
                type: 'experience',
                title: '',
                organization: '',
                location: '',
                employement_type: '',
                start_date: '',
                end_date: '',
                description: '',
                tag_ids: [],
            });
        } else if (entity === 'certificates') {
            setFormData({ title: '', type: 'training', issuer: '', date: '', url: '' });
        } else if (entity === 'categories' || entity === 'tags' || entity === 'technologies') {
            setFormData({ name: '', slug: '', description: '' });
        } else if (entity === 'skillGroup') {
            setFormData({ name: '' });
        } else if (entity === 'skillItem') {
            setFormData({ skill_group_id: auxData.skillGroups[0]?.id || '', name: '' });
        } else if (entity === 'users') {
            setFormData({ fullname: '', username: '', email: '', password: '', role: 'author' });
        }
        setModalOpen(true);
    };

    const openEditModal = (item, entity = activeTab) => {
        setModalMode('edit');
        setModalEntity(entity);
        setEditingItem(item);
        setFormError('');
        setFieldErrors({});
        setFileData({});

        if (entity === 'posts') {
            setFormData({
                title: item.title || '',
                slug: item.slug || '',
                description: item.description || '',
                content: item.content || '',
                category_id: item.category_id || '',
                status: item.status || 'published',
            });
        } else if (entity === 'projects') {
            setFormData({
                name: item.name || '',
                description: item.description || '',
                github: item.github || '',
                github2: item.github2 || '',
                url: item.url || '',
                technology_ids: (item.technologies || []).map((t) => t.id),
            });
        } else if (entity === 'journeys') {
            setFormData({
                type: item.type || 'experience',
                title: item.title || '',
                organization: item.organization || '',
                location: item.location || '',
                employement_type: item.employement_type || '',
                start_date: item.start_date ? item.start_date.slice(0, 10) : '',
                end_date: item.end_date ? item.end_date.slice(0, 10) : '',
                description: item.description || '',
                tag_ids: (item.tags || []).map((t) => t.id),
            });
        } else if (entity === 'certificates') {
            setFormData({
                title: item.title || '',
                type: item.type || 'training',
                issuer: item.issuer || '',
                date: item.date ? item.date.slice(0, 10) : '',
                url: item.url || '',
            });
        } else if (entity === 'categories' || entity === 'tags' || entity === 'technologies') {
            setFormData({ name: item.name || '', slug: item.slug || '', description: item.description || '' });
        } else if (entity === 'skillGroup') {
            setFormData({ name: item.name || '' });
        } else if (entity === 'skillItem') {
            setFormData({ skill_group_id: item.skill_group_id || '', name: item.name || '' });
        } else if (entity === 'users') {
            setFormData({
                fullname: item.fullname || '',
                email: item.email || '',
                role: item.role || 'author',
            });
        }
        setModalOpen(true);
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setFormError('');
        setFieldErrors({});

        try {
            if (modalEntity === 'posts') {
                const fd = new FormData();
                fd.append('title', formData.title || '');
                fd.append('slug', formData.slug || '');
                fd.append('content', formData.content || '');
                if (formData.description) fd.append('description', formData.description);
                if (formData.category_id) fd.append('category_id', formData.category_id);
                if (formData.status) fd.append('status', formData.status);
                if (fileData.thumbnail) fd.append('thumbnail', fileData.thumbnail);

                if (modalMode === 'create') await api.createPost(fd);
                else await api.updatePost(editingItem.id, fd);
            } else if (modalEntity === 'projects') {
                const fd = new FormData();
                fd.append('name', formData.name || '');
                if (formData.description) fd.append('description', formData.description);
                if (formData.github) fd.append('github', formData.github);
                if (formData.github2) fd.append('github2', formData.github2);
                if (formData.url) fd.append('url', formData.url);
                (formData.technology_ids || []).forEach((id) => fd.append('technology_ids[]', id));
                if (fileData.thumbnail) fd.append('thumbnail', fileData.thumbnail);

                if (modalMode === 'create') await api.createProject(fd);
                else await api.updateProject(editingItem.id, fd);
            } else if (modalEntity === 'journeys') {
                const payload = {
                    ...formData,
                    end_date: formData.end_date || null,
                    employement_type: formData.employement_type || null,
                    description: formData.description || null,
                };
                if (modalMode === 'create') await api.createJourney(payload);
                else await api.updateJourney(editingItem.id, payload);
            } else if (modalEntity === 'certificates') {
                const payload = { ...formData, url: formData.url || null };
                if (modalMode === 'create') await api.createCertificate(payload);
                else await api.updateCertificate(editingItem.id, payload);
            } else if (modalEntity === 'categories') {
                if (modalMode === 'create') await api.createCategory(formData);
                else await api.updateCategory(editingItem.id, formData);
            } else if (modalEntity === 'tags') {
                if (modalMode === 'create') await api.createTag(formData);
                else await api.updateTag(editingItem.id, formData);
            } else if (modalEntity === 'technologies') {
                if (modalMode === 'create') await api.createTechnology(formData);
                else await api.updateTechnology(editingItem.id, formData);
            } else if (modalEntity === 'skillGroup') {
                if (modalMode === 'create') await api.createSkillGroup(formData);
                else await api.updateSkillGroup(editingItem.id, formData);
            } else if (modalEntity === 'skillItem') {
                const fd = new FormData();
                fd.append('skill_group_id', formData.skill_group_id || '');
                fd.append('name', formData.name || '');
                if (fileData.icon) fd.append('icon', fileData.icon);

                if (modalMode === 'create') await api.createSkillItem(fd);
                else await api.updateSkillItem(editingItem.id, fd);
            } else if (modalEntity === 'users') {
                if (modalMode === 'create') await api.createUser(formData);
                else await api.updateUser(editingItem.id, formData);
            }

            setModalOpen(false);
            loadTabData(activeTab);
        } catch (err) {
            setFormError(err.message || 'Operation failed.');
            if (err.errors) setFieldErrors(err.errors);
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (id, entity = activeTab) => {
        if (!window.confirm('Are you sure you want to delete this item?')) return;
        try {
            if (entity === 'posts') await api.deletePost(id);
            else if (entity === 'projects') await api.deleteProject(id);
            else if (entity === 'journeys') await api.deleteJourney(id);
            else if (entity === 'certificates') await api.deleteCertificate(id);
            else if (entity === 'categories') await api.deleteCategory(id);
            else if (entity === 'tags') await api.deleteTag(id);
            else if (entity === 'technologies') await api.deleteTechnology(id);
            else if (entity === 'comments') await api.deleteComment(id);
            else if (entity === 'skillGroup') await api.deleteSkillGroup(id);
            else if (entity === 'skillItem') await api.deleteSkillItem(id);
            else if (entity === 'users') await api.deleteUser(id);
            loadTabData(activeTab);
        } catch (err) {
            setError(err.message || 'Failed to delete item.');
        }
    };

    const handleToggleApprove = async (id) => {
        try {
            await api.toggleApproveComment(id);
            loadTabData('comments');
        } catch (err) {
            setError(err.message || 'Failed to update comment approval.');
        }
    };

    const toggleArrayId = (key, id) => {
        setFormData((prev) => {
            const current = prev[key] || [];
            const exists = current.includes(id);
            return {
                ...prev,
                [key]: exists ? current.filter((x) => x !== id) : [...current, id],
            };
        });
    };

    if (initializing) {
        return (
            <div className="min-h-screen font-sans antialiased text-foreground bg-background bg-grid flex items-center justify-center p-6">
                <div className="w-full max-w-md rounded-2xl border border-border bg-card/80 p-6 space-y-4 animate-pulse">
                    <div className="h-4 w-32 rounded bg-muted-foreground/20" />
                    <div className="h-7 w-48 rounded bg-muted-foreground/20" />
                    <div className="h-24 w-full rounded-xl bg-muted-foreground/15" />
                </div>
            </div>
        );
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    const activeNav = navItems.find((n) => n.key === activeTab) || navItems[0];

    return (
        <div className="min-h-screen font-sans antialiased text-foreground bg-background bg-grid relative flex flex-col">
            <div className="noise-overlay" />

            {/* Top Navbar */}
            <header className="sticky top-0 z-40 border-b border-border/50 bg-background/80 backdrop-blur-xl">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            onClick={() => setSidebarOpen((prev) => !prev)}
                            className="inline-flex lg:hidden items-center justify-center rounded-md hover:bg-accent h-9 w-9"
                            aria-label="Toggle sidebar"
                        >
                            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>
                        <Link to="/" className="flex items-center gap-2.5">
                            <img width="28px" src="/assets/ziids.webp" alt="Logo" />
                            <span className="font-mono text-sm font-semibold hidden sm:inline">Dashboard</span>
                        </Link>
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider bg-emerald-500/10 text-emerald-500">
                            {user?.role}
                        </span>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-3">
                        <Link
                            to="/"
                            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border bg-card/50 text-xs font-mono text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
                        >
                            View Site
                            <ExternalLink className="w-3 h-3" />
                        </Link>

                        <button
                            onClick={toggleTheme}
                            className="inline-flex items-center justify-center rounded-md hover:bg-accent hover:text-accent-foreground h-9 w-9 p-0 relative"
                            type="button"
                        >
                            <Sun className={`h-[1.15rem] w-[1.15rem] transition-all ${isDark ? '-rotate-90 scale-0' : 'rotate-0 scale-100'}`} />
                            <Moon className={`absolute h-[1.15rem] w-[1.15rem] transition-all ${isDark ? 'rotate-0 scale-100' : 'rotate-90 scale-0'}`} />
                            <span className="sr-only">Toggle theme</span>
                        </button>

                        <button
                            type="button"
                            onClick={handleLogout}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border bg-card/50 text-xs font-mono text-muted-foreground hover:text-red-500 hover:border-red-500/40 transition-colors"
                        >
                            <LogOut className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">Logout</span>
                        </button>
                    </div>
                </div>
            </header>

            <div className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 flex gap-8">
                {/* Sidebar */}
                <aside
                    className={`${
                        sidebarOpen ? 'fixed inset-y-0 left-0 top-16 z-30 w-64 bg-background/95 backdrop-blur-xl p-4 border-r border-border' : 'hidden'
                    } lg:block lg:static lg:w-56 lg:shrink-0 lg:bg-transparent lg:p-0 lg:border-0`}
                >
                    <div className="rounded-2xl border border-border bg-card/70 backdrop-blur-sm p-3 space-y-1 sticky top-24">
                        <div className="px-3 py-2 mb-2 border-b border-border/60">
                            <p className="text-sm font-semibold truncate">{user?.fullname}</p>
                            <p className="text-xs font-mono text-muted-foreground truncate">@{user?.username}</p>
                        </div>

                        {navItems.map((item) => {
                            const Icon = item.icon;
                            const active = activeTab === item.key;
                            return (
                                <button
                                    key={item.key}
                                    type="button"
                                    onClick={() => {
                                        setActiveTab(item.key);
                                        setSidebarOpen(false);
                                    }}
                                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors ${
                                        active
                                            ? 'bg-emerald-500/10 text-emerald-500 font-medium border border-emerald-500/20'
                                            : 'text-muted-foreground hover:text-foreground hover:bg-accent/60'
                                    }`}
                                >
                                    <span className="flex items-center gap-2.5">
                                        <Icon className="w-4 h-4" />
                                        {item.label}
                                    </span>
                                    {item.adminOnly && (
                                        <span className="text-[10px] font-mono opacity-70">admin</span>
                                    )}
                                </button>
                            );
                        })}
                    </div>
                </aside>

                {/* Main Content */}
                <main className="flex-1 min-w-0">
                    {/* Section Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-card/50 mb-3">
                                <span className="text-xs font-mono text-emerald-500">
                                    Dashboard — {activeNav.label}
                                </span>
                            </div>
                            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                                {activeTab === 'overview' ? `Welcome, ${user?.fullname}` : `Manage ${activeNav.label}`}
                            </h1>
                        </div>

                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                onClick={() => loadTabData(activeTab)}
                                className="inline-flex items-center gap-1.5 h-9 px-3 rounded-md border border-border bg-card text-xs font-mono text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
                            >
                                <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                                Refresh
                            </button>

                            {activeTab === 'skills' ? (
                                <>
                                    <button
                                        type="button"
                                        onClick={() => openCreateModal('skillGroup')}
                                        className="inline-flex items-center gap-1.5 h-9 px-3 rounded-md border border-border bg-card text-xs font-medium hover:bg-accent transition-colors"
                                    >
                                        <Plus className="w-3.5 h-3.5" />
                                        Group
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => openCreateModal('skillItem')}
                                        className="inline-flex items-center gap-1.5 h-9 px-4 rounded-md bg-primary text-primary-foreground text-xs font-medium hover:bg-primary/90 transition-colors"
                                    >
                                        <Plus className="w-3.5 h-3.5" />
                                        Skill Item
                                    </button>
                                </>
                            ) : (
                                activeTab !== 'overview' &&
                                activeTab !== 'comments' && (
                                    <button
                                        type="button"
                                        onClick={() => openCreateModal(activeTab)}
                                        className="inline-flex items-center gap-1.5 h-9 px-4 rounded-md bg-primary text-primary-foreground text-xs font-medium hover:bg-primary/90 transition-colors"
                                    >
                                        <Plus className="w-4 h-4" />
                                        Add New
                                    </button>
                                )
                            )}
                        </div>
                    </div>

                    {error && (
                        <div className="mb-6 rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-xs font-mono text-destructive dark:text-red-400">
                            {error}
                        </div>
                    )}

                    {/* Overview Tab */}
                    {activeTab === 'overview' && (
                        loading ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 animate-pulse">
                                {[1, 2, 3, 4, 5, 6].map((n) => (
                                    <div key={n} className="rounded-xl border border-border bg-card/60 p-6 h-28" />
                                ))}
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                {[
                                    { key: 'posts', label: 'Articles', value: stats?.posts ?? 0, icon: FileText },
                                    { key: 'projects', label: 'Projects', value: stats?.projects ?? 0, icon: FolderKanban },
                                    { key: 'journeys', label: 'Journeys', value: stats?.journeys ?? 0, icon: Briefcase },
                                    { key: 'certificates', label: 'Certificates', value: stats?.certificates ?? 0, icon: Award },
                                    { key: 'comments', label: 'Comments', value: stats?.comments ?? 0, icon: MessageSquare },
                                    ...(isAdmin
                                        ? [
                                              { key: 'skills', label: 'Skill Groups', value: stats?.skills ?? 0, icon: Hash },
                                              { key: 'users', label: 'Users', value: stats?.users ?? 0, icon: Users },
                                          ]
                                        : []),
                                ].map((card) => {
                                    const Icon = card.icon;
                                    return (
                                        <button
                                            key={card.key}
                                            type="button"
                                            onClick={() => setActiveTab(card.key)}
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
                                        </button>
                                    );
                                })}
                            </div>
                        )
                    )}

                    {/* Resource Lists */}
                    {activeTab !== 'overview' && (
                        loading ? (
                            <TableSkeleton />
                        ) : items.length === 0 ? (
                            <div className="rounded-xl border border-border bg-card/50 p-8 text-center text-sm text-muted-foreground">
                                No {activeNav.label.toLowerCase()} found yet.
                            </div>
                        ) : activeTab === 'skills' ? (
                            <div className="grid md:grid-cols-2 gap-6">
                                {items.map((group) => (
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
                                                <button
                                                    type="button"
                                                    onClick={() => openEditModal(group, 'skillGroup')}
                                                    className="p-1.5 rounded hover:bg-accent text-muted-foreground hover:text-foreground"
                                                    aria-label="Edit group"
                                                >
                                                    <Pencil className="w-3.5 h-3.5" />
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => handleDelete(group.id, 'skillGroup')}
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
                                                            <button
                                                                type="button"
                                                                onClick={() => openEditModal(skill, 'skillItem')}
                                                                className="p-1 rounded hover:bg-accent text-muted-foreground hover:text-foreground"
                                                            >
                                                                <Pencil className="w-3.5 h-3.5" />
                                                            </button>
                                                            <button
                                                                type="button"
                                                                onClick={() => handleDelete(skill.id, 'skillItem')}
                                                                className="p-1 rounded hover:bg-accent text-muted-foreground hover:text-red-500"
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
                        ) : (
                            <div className="space-y-3">
                                {items.map((item) => (
                                    <div
                                        key={item.id}
                                        className="rounded-xl border border-border bg-card/70 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-primary/30 transition-colors"
                                    >
                                        <div className="min-w-0 flex-1">
                                            {activeTab === 'posts' && (
                                                <>
                                                    <div className="flex flex-wrap items-center gap-2 mb-1">
                                                        <h3 className="font-semibold text-sm truncate">{item.title}</h3>
                                                        <span
                                                            className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase ${
                                                                item.status === 'published'
                                                                    ? 'bg-emerald-500/10 text-emerald-500'
                                                                    : 'bg-amber-500/10 text-amber-500'
                                                            }`}
                                                        >
                                                            {item.status}
                                                        </span>
                                                        {item.category && (
                                                            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-muted text-muted-foreground">
                                                                {item.category.name}
                                                            </span>
                                                        )}
                                                    </div>
                                                    <p className="text-xs font-mono text-muted-foreground truncate">
                                                        /{item.slug} · {formatDate(item.created_at)}
                                                    </p>
                                                </>
                                            )}

                                            {activeTab === 'projects' && (
                                                <>
                                                    <h3 className="font-semibold text-sm mb-1">{item.name}</h3>
                                                    <p className="text-xs text-muted-foreground line-clamp-1 mb-1.5">
                                                        {item.description || 'No description'}
                                                    </p>
                                                    <div className="flex flex-wrap gap-1.5">
                                                        {(item.technologies || []).map((t) => (
                                                            <span
                                                                key={t.id}
                                                                className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-500"
                                                            >
                                                                {t.name}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </>
                                            )}

                                            {activeTab === 'journeys' && (
                                                <>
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
                                                </>
                                            )}

                                            {activeTab === 'certificates' && (
                                                <>
                                                    <div className="flex flex-wrap items-center gap-2 mb-1">
                                                        <span
                                                            className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase ${
                                                                item.type === 'competition'
                                                                    ? 'bg-amber-500/10 text-amber-500'
                                                                    : 'bg-emerald-500/10 text-emerald-500'
                                                            }`}
                                                        >
                                                            {item.type}
                                                        </span>
                                                        <h3 className="font-semibold text-sm">{item.title}</h3>
                                                    </div>
                                                    <p className="text-xs text-muted-foreground">
                                                        {item.issuer} · {formatMonthYear(item.date)}
                                                    </p>
                                                </>
                                            )}

                                            {(activeTab === 'categories' ||
                                                activeTab === 'tags' ||
                                                activeTab === 'technologies') && (
                                                <>
                                                    <div className="flex items-center gap-2 mb-0.5">
                                                        <h3 className="font-semibold text-sm">{item.name}</h3>
                                                        <span className="text-xs font-mono text-emerald-500">/{item.slug}</span>
                                                    </div>
                                                    {item.description && (
                                                        <p className="text-xs text-muted-foreground">{item.description}</p>
                                                    )}
                                                </>
                                            )}

                                            {activeTab === 'comments' && (
                                                <>
                                                    <div className="flex flex-wrap items-center gap-2 mb-1">
                                                        <h3 className="font-semibold text-sm">{item.name}</h3>
                                                        <span className="text-xs font-mono text-muted-foreground">
                                                            ({item.email})
                                                        </span>
                                                        <span
                                                            className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase ${
                                                                item.is_approved
                                                                    ? 'bg-emerald-500/10 text-emerald-500'
                                                                    : 'bg-amber-500/10 text-amber-500'
                                                            }`}
                                                        >
                                                            {item.is_approved ? 'Approved' : 'Pending'}
                                                        </span>
                                                    </div>
                                                    <p className="text-xs text-muted-foreground">{item.message}</p>
                                                </>
                                            )}

                                            {activeTab === 'users' && (
                                                <>
                                                    <div className="flex flex-wrap items-center gap-2 mb-0.5">
                                                        <h3 className="font-semibold text-sm">{item.fullname}</h3>
                                                        <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-emerald-500/10 text-emerald-500">
                                                            {item.role}
                                                        </span>
                                                    </div>
                                                    <p className="text-xs font-mono text-muted-foreground">
                                                        @{item.username} · {item.email}
                                                    </p>
                                                </>
                                            )}
                                        </div>

                                        <div className="flex items-center gap-1.5 shrink-0">
                                            {activeTab === 'comments' ? (
                                                <button
                                                    type="button"
                                                    onClick={() => handleToggleApprove(item.id)}
                                                    className="inline-flex items-center gap-1.5 px-2.5 h-8 rounded-md border border-border bg-background text-xs font-mono hover:bg-accent transition-colors"
                                                >
                                                    {item.is_approved ? (
                                                        <>
                                                            <XCircle className="w-3.5 h-3.5 text-amber-500" />
                                                            Unapprove
                                                        </>
                                                    ) : (
                                                        <>
                                                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                                                            Approve
                                                        </>
                                                    )}
                                                </button>
                                            ) : (
                                                <button
                                                    type="button"
                                                    onClick={() => openEditModal(item)}
                                                    className="inline-flex items-center justify-center w-8 h-8 rounded-md border border-border bg-background text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
                                                    aria-label="Edit"
                                                >
                                                    <Pencil className="w-3.5 h-3.5" />
                                                </button>
                                            )}
                                            <button
                                                type="button"
                                                onClick={() => handleDelete(item.id)}
                                                className="inline-flex items-center justify-center w-8 h-8 rounded-md border border-border bg-background text-muted-foreground hover:text-red-500 hover:border-red-500/40 transition-colors"
                                                aria-label="Delete"
                                            >
                                                <Trash2 className="w-3.5 h-3.5" />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )
                    )}
                </main>
            </div>

            {/* Create / Edit Modal */}
            <DashboardModal
                open={modalOpen}
                onClose={() => setModalOpen(false)}
                title={`${modalMode === 'create' ? 'create' : 'edit'}/${modalEntity}`}
            >
                <form onSubmit={handleFormSubmit} className="space-y-4">
                    {formError && (
                        <div className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-xs font-mono text-destructive dark:text-red-400">
                            {formError}
                        </div>
                    )}

                    {modalEntity === 'posts' && (
                        <>
                            <Field label="Title" error={fieldErrors.title}>
                                <input
                                    type="text"
                                    required
                                    value={formData.title || ''}
                                    onChange={(e) => {
                                        const title = e.target.value;
                                        setFormData((prev) => ({
                                            ...prev,
                                            title,
                                            ...(modalMode === 'create' ? { slug: slugify(title) } : {}),
                                        }));
                                    }}
                                    className={INPUT_CLASS}
                                />
                            </Field>
                            <Field label="Slug" error={fieldErrors.slug}>
                                <input
                                    type="text"
                                    required
                                    value={formData.slug || ''}
                                    onChange={(e) => setFormData((prev) => ({ ...prev, slug: e.target.value }))}
                                    className={INPUT_CLASS}
                                />
                            </Field>
                            <div className="grid sm:grid-cols-2 gap-4">
                                <Field label="Category" error={fieldErrors.category_id}>
                                    <select
                                        value={formData.category_id || ''}
                                        onChange={(e) => setFormData((prev) => ({ ...prev, category_id: e.target.value }))}
                                        className={INPUT_CLASS}
                                    >
                                        <option value="">None</option>
                                        {auxData.categories.map((cat) => (
                                            <option key={cat.id} value={cat.id}>
                                                {cat.name}
                                            </option>
                                        ))}
                                    </select>
                                </Field>
                                <Field label="Status" error={fieldErrors.status}>
                                    <select
                                        value={formData.status || 'published'}
                                        onChange={(e) => setFormData((prev) => ({ ...prev, status: e.target.value }))}
                                        className={INPUT_CLASS}
                                    >
                                        <option value="published">Published</option>
                                        <option value="draft">Draft</option>
                                    </select>
                                </Field>
                            </div>
                            <Field label="Description" error={fieldErrors.description}>
                                <input
                                    type="text"
                                    value={formData.description || ''}
                                    onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                                    className={INPUT_CLASS}
                                />
                            </Field>
                            <Field label="Content (min. 10 chars)" error={fieldErrors.content}>
                                <textarea
                                    required
                                    minLength={10}
                                    value={formData.content || ''}
                                    onChange={(e) => setFormData((prev) => ({ ...prev, content: e.target.value }))}
                                    className={TEXTAREA_CLASS}
                                />
                            </Field>
                            <Field label="Thumbnail" error={fieldErrors.thumbnail} hint="jpg, jpeg, png, webp (max 2MB)">
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => setFileData({ thumbnail: e.target.files?.[0] || null })}
                                    className="text-xs font-mono text-muted-foreground"
                                />
                            </Field>
                        </>
                    )}

                    {modalEntity === 'projects' && (
                        <>
                            <Field label="Project Name" error={fieldErrors.name}>
                                <input
                                    type="text"
                                    required
                                    value={formData.name || ''}
                                    onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                                    className={INPUT_CLASS}
                                />
                            </Field>
                            <Field label="Description" error={fieldErrors.description}>
                                <textarea
                                    value={formData.description || ''}
                                    onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                                    className={TEXTAREA_CLASS}
                                />
                            </Field>
                            <div className="grid sm:grid-cols-2 gap-4">
                                <Field label="GitHub URL" error={fieldErrors.github}>
                                    <input
                                        type="url"
                                        placeholder="https://github.com/..."
                                        value={formData.github || ''}
                                        onChange={(e) => setFormData((prev) => ({ ...prev, github: e.target.value }))}
                                        className={INPUT_CLASS}
                                    />
                                </Field>
                                <Field label="GitHub URL 2 (Optional)" error={fieldErrors.github2}>
                                    <input
                                        type="url"
                                        placeholder="https://github.com/..."
                                        value={formData.github2 || ''}
                                        onChange={(e) => setFormData((prev) => ({ ...prev, github2: e.target.value }))}
                                        className={INPUT_CLASS}
                                    />
                                </Field>
                            </div>
                            <Field label="Live Demo URL" error={fieldErrors.url}>
                                <input
                                    type="url"
                                    placeholder="https://..."
                                    value={formData.url || ''}
                                    onChange={(e) => setFormData((prev) => ({ ...prev, url: e.target.value }))}
                                    className={INPUT_CLASS}
                                />
                            </Field>
                            {auxData.technologies.length > 0 && (
                                <Field label="Technologies" error={fieldErrors.technology_ids}>
                                    <div className="flex flex-wrap gap-2">
                                        {auxData.technologies.map((tech) => {
                                            const selected = (formData.technology_ids || []).includes(tech.id);
                                            return (
                                                <button
                                                    key={tech.id}
                                                    type="button"
                                                    onClick={() => toggleArrayId('technology_ids', tech.id)}
                                                    className={`px-2.5 py-1 rounded text-xs font-mono border transition-colors ${
                                                        selected
                                                            ? 'border-emerald-500 bg-emerald-500/15 text-emerald-500'
                                                            : 'border-border bg-background text-muted-foreground hover:text-foreground'
                                                    }`}
                                                >
                                                    {tech.name}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </Field>
                            )}
                            <Field label="Thumbnail" error={fieldErrors.thumbnail}>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => setFileData({ thumbnail: e.target.files?.[0] || null })}
                                    className="text-xs font-mono text-muted-foreground"
                                />
                            </Field>
                        </>
                    )}

                    {modalEntity === 'journeys' && (
                        <>
                            <div className="grid sm:grid-cols-2 gap-4">
                                <Field label="Type" error={fieldErrors.type}>
                                    <select
                                        value={formData.type || 'experience'}
                                        onChange={(e) => setFormData((prev) => ({ ...prev, type: e.target.value }))}
                                        className={INPUT_CLASS}
                                    >
                                        <option value="experience">Experience</option>
                                        <option value="education">Education</option>
                                    </select>
                                </Field>
                                <Field label="Employment Type" error={fieldErrors.employement_type}>
                                    <input
                                        type="text"
                                        placeholder="Internship / Full-time"
                                        value={formData.employement_type || ''}
                                        onChange={(e) =>
                                            setFormData((prev) => ({ ...prev, employement_type: e.target.value }))
                                        }
                                        className={INPUT_CLASS}
                                    />
                                </Field>
                            </div>
                            <Field label="Title / Role / Degree" error={fieldErrors.title}>
                                <input
                                    type="text"
                                    required
                                    value={formData.title || ''}
                                    onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                                    className={INPUT_CLASS}
                                />
                            </Field>
                            <div className="grid sm:grid-cols-2 gap-4">
                                <Field label="Organization" error={fieldErrors.organization}>
                                    <input
                                        type="text"
                                        required
                                        value={formData.organization || ''}
                                        onChange={(e) => setFormData((prev) => ({ ...prev, organization: e.target.value }))}
                                        className={INPUT_CLASS}
                                    />
                                </Field>
                                <Field label="Location" error={fieldErrors.location}>
                                    <input
                                        type="text"
                                        required
                                        value={formData.location || ''}
                                        onChange={(e) => setFormData((prev) => ({ ...prev, location: e.target.value }))}
                                        className={INPUT_CLASS}
                                    />
                                </Field>
                            </div>
                            <div className="grid sm:grid-cols-2 gap-4">
                                <Field label="Start Date" error={fieldErrors.start_date}>
                                    <input
                                        type="date"
                                        required
                                        value={formData.start_date || ''}
                                        onChange={(e) => setFormData((prev) => ({ ...prev, start_date: e.target.value }))}
                                        className={INPUT_CLASS}
                                    />
                                </Field>
                                <Field label="End Date (Optional)" error={fieldErrors.end_date}>
                                    <input
                                        type="date"
                                        value={formData.end_date || ''}
                                        onChange={(e) => setFormData((prev) => ({ ...prev, end_date: e.target.value }))}
                                        className={INPUT_CLASS}
                                    />
                                </Field>
                            </div>
                            <Field label="Description" error={fieldErrors.description}>
                                <textarea
                                    value={formData.description || ''}
                                    onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                                    className={TEXTAREA_CLASS}
                                />
                            </Field>
                            {auxData.tags.length > 0 && (
                                <Field label="Tags" error={fieldErrors.tag_ids}>
                                    <div className="flex flex-wrap gap-2">
                                        {auxData.tags.map((tag) => {
                                            const selected = (formData.tag_ids || []).includes(tag.id);
                                            return (
                                                <button
                                                    key={tag.id}
                                                    type="button"
                                                    onClick={() => toggleArrayId('tag_ids', tag.id)}
                                                    className={`px-2.5 py-1 rounded text-xs font-mono border transition-colors ${
                                                        selected
                                                            ? 'border-emerald-500 bg-emerald-500/15 text-emerald-500'
                                                            : 'border-border bg-background text-muted-foreground hover:text-foreground'
                                                    }`}
                                                >
                                                    {tag.name}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </Field>
                            )}
                        </>
                    )}

                    {modalEntity === 'certificates' && (
                        <>
                            <Field label="Title" error={fieldErrors.title}>
                                <input
                                    type="text"
                                    required
                                    value={formData.title || ''}
                                    onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                                    className={INPUT_CLASS}
                                />
                            </Field>
                            <div className="grid sm:grid-cols-2 gap-4">
                                <Field label="Type" error={fieldErrors.type}>
                                    <select
                                        value={formData.type || 'training'}
                                        onChange={(e) => setFormData((prev) => ({ ...prev, type: e.target.value }))}
                                        className={INPUT_CLASS}
                                    >
                                        <option value="training">Training</option>
                                        <option value="competition">Competition</option>
                                    </select>
                                </Field>
                                <Field label="Date" error={fieldErrors.date}>
                                    <input
                                        type="date"
                                        required
                                        value={formData.date || ''}
                                        onChange={(e) => setFormData((prev) => ({ ...prev, date: e.target.value }))}
                                        className={INPUT_CLASS}
                                    />
                                </Field>
                            </div>
                            <Field label="Issuer" error={fieldErrors.issuer}>
                                <input
                                    type="text"
                                    required
                                    value={formData.issuer || ''}
                                    onChange={(e) => setFormData((prev) => ({ ...prev, issuer: e.target.value }))}
                                    className={INPUT_CLASS}
                                />
                            </Field>
                            <Field label="Certificate URL" error={fieldErrors.url}>
                                <input
                                    type="url"
                                    placeholder="https://..."
                                    value={formData.url || ''}
                                    onChange={(e) => setFormData((prev) => ({ ...prev, url: e.target.value }))}
                                    className={INPUT_CLASS}
                                />
                            </Field>
                        </>
                    )}

                    {(modalEntity === 'categories' || modalEntity === 'tags' || modalEntity === 'technologies') && (
                        <>
                            <Field label="Name" error={fieldErrors.name}>
                                <input
                                    type="text"
                                    required
                                    value={formData.name || ''}
                                    onChange={(e) => {
                                        const name = e.target.value;
                                        setFormData((prev) => ({
                                            ...prev,
                                            name,
                                            ...(modalMode === 'create' ? { slug: slugify(name) } : {}),
                                        }));
                                    }}
                                    className={INPUT_CLASS}
                                />
                            </Field>
                            <Field label="Slug" error={fieldErrors.slug}>
                                <input
                                    type="text"
                                    required
                                    value={formData.slug || ''}
                                    onChange={(e) => setFormData((prev) => ({ ...prev, slug: e.target.value }))}
                                    className={INPUT_CLASS}
                                />
                            </Field>
                            <Field label="Description" error={fieldErrors.description}>
                                <textarea
                                    value={formData.description || ''}
                                    onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                                    className={TEXTAREA_CLASS}
                                />
                            </Field>
                        </>
                    )}

                    {modalEntity === 'skillGroup' && (
                        <Field label="Group Name" error={fieldErrors.name}>
                            <input
                                type="text"
                                required
                                placeholder="Backend / Frontend / DevOps"
                                value={formData.name || ''}
                                onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                                className={INPUT_CLASS}
                            />
                        </Field>
                    )}

                    {modalEntity === 'skillItem' && (
                        <>
                            <Field label="Skill Group" error={fieldErrors.skill_group_id}>
                                <select
                                    required
                                    value={formData.skill_group_id || ''}
                                    onChange={(e) => setFormData((prev) => ({ ...prev, skill_group_id: e.target.value }))}
                                    className={INPUT_CLASS}
                                >
                                    <option value="">Select group</option>
                                    {auxData.skillGroups.map((g) => (
                                        <option key={g.id} value={g.id}>
                                            {g.name}
                                        </option>
                                    ))}
                                </select>
                            </Field>
                            <Field label="Skill Name" error={fieldErrors.name}>
                                <input
                                    type="text"
                                    required
                                    value={formData.name || ''}
                                    onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                                    className={INPUT_CLASS}
                                />
                            </Field>
                            <Field
                                label="SVG Icon"
                                error={fieldErrors.icon}
                                hint={modalMode === 'create' ? 'Required .svg file (max 2MB)' : 'Optional .svg file'}
                            >
                                <input
                                    type="file"
                                    accept=".svg,image/svg+xml"
                                    required={modalMode === 'create'}
                                    onChange={(e) => setFileData({ icon: e.target.files?.[0] || null })}
                                    className="text-xs font-mono text-muted-foreground"
                                />
                            </Field>
                        </>
                    )}

                    {modalEntity === 'users' && (
                        <>
                            <Field label="Full Name" error={fieldErrors.fullname}>
                                <input
                                    type="text"
                                    required
                                    value={formData.fullname || ''}
                                    onChange={(e) => setFormData((prev) => ({ ...prev, fullname: e.target.value }))}
                                    className={INPUT_CLASS}
                                />
                            </Field>
                            {modalMode === 'create' && (
                                <Field label="Username" error={fieldErrors.username}>
                                    <input
                                        type="text"
                                        required
                                        value={formData.username || ''}
                                        onChange={(e) => setFormData((prev) => ({ ...prev, username: e.target.value }))}
                                        className={INPUT_CLASS}
                                    />
                                </Field>
                            )}
                            <Field label="Email" error={fieldErrors.email}>
                                <input
                                    type="email"
                                    required
                                    value={formData.email || ''}
                                    onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                                    className={INPUT_CLASS}
                                />
                            </Field>
                            {modalMode === 'create' && (
                                <Field label="Password (min. 8 chars)" error={fieldErrors.password}>
                                    <input
                                        type="password"
                                        required
                                        minLength={8}
                                        value={formData.password || ''}
                                        onChange={(e) => setFormData((prev) => ({ ...prev, password: e.target.value }))}
                                        className={INPUT_CLASS}
                                    />
                                </Field>
                            )}
                            <Field label="Role" error={fieldErrors.role}>
                                <select
                                    value={formData.role || 'author'}
                                    onChange={(e) => setFormData((prev) => ({ ...prev, role: e.target.value }))}
                                    className={INPUT_CLASS}
                                >
                                    <option value="author">Author</option>
                                    <option value="admin">Admin</option>
                                </select>
                            </Field>
                        </>
                    )}

                    <div className="flex items-center justify-end gap-2 pt-4 border-t border-border/80">
                        <button
                            type="button"
                            onClick={() => setModalOpen(false)}
                            className="h-9 px-4 rounded-md border border-input bg-background text-xs font-medium hover:bg-accent transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={submitting}
                            className="inline-flex items-center gap-1.5 h-9 px-5 rounded-md bg-primary text-primary-foreground text-xs font-medium hover:bg-primary/90 disabled:opacity-50 transition-colors"
                        >
                            {submitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                            {modalMode === 'create' ? 'Create' : 'Save Changes'}
                        </button>
                    </div>
                </form>
            </DashboardModal>
        </div>
    );
}
