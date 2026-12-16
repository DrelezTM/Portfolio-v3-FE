import { useState } from 'react';
import { Link, Navigate, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
    Award,
    Briefcase,
    Code2,
    FileText,
    FolderKanban,
    Hash,
    Layers,
    LayoutDashboard,
    LogOut,
    Menu,
    MessageSquare,
    Moon,
    Sun,
    Tag,
    Users,
    X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../hooks/useTheme';

export default function DashboardLayout() {
    const navigate = useNavigate();
    const { user, isAuthenticated, isAdmin, initializing, logout } = useAuth();
    const { isDark, toggleTheme } = useTheme();
    const [sidebarOpen, setSidebarOpen] = useState(false);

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

    const navItems = [
        { to: '/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
        { to: '/dashboard/articles', label: 'Articles', icon: FileText },
        { to: '/dashboard/categories', label: 'Categories', icon: Layers },
        { to: '/dashboard/comments', label: 'Comments', icon: MessageSquare },
        ...(isAdmin
            ? [
                  { to: '/dashboard/projects', label: 'Projects', icon: FolderKanban, adminOnly: true },
                  { to: '/dashboard/journeys', label: 'Journeys', icon: Briefcase, adminOnly: true },
                  { to: '/dashboard/certificates', label: 'Certificates', icon: Award, adminOnly: true },
                  { to: '/dashboard/tags', label: 'Tags', icon: Tag, adminOnly: true },
                  { to: '/dashboard/technologies', label: 'Technologies', icon: Code2, adminOnly: true },
                  { to: '/dashboard/skills', label: 'Skills', icon: Hash, adminOnly: true },
                  { to: '/dashboard/users', label: 'Users', icon: Users, adminOnly: true },
              ]
            : []),
    ];

    const handleLogout = async () => {
        await logout();
        navigate('/login', { replace: true });
    };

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
                        </Link>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-3">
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
                        sidebarOpen
                            ? 'fixed inset-y-0 left-0 top-16 z-30 w-64 bg-background/95 backdrop-blur-xl p-4 border-r border-border'
                            : 'hidden'
                    } lg:block lg:static lg:w-56 lg:shrink-0 lg:bg-transparent lg:p-0 lg:border-0`}
                >
                    <div className="rounded-2xl border border-border bg-card/70 backdrop-blur-sm p-3 space-y-1 sticky top-24">
                        <div className="px-3 py-2 mb-2 border-b border-border/60">
                            <p className="text-sm font-semibold truncate">{user?.fullname}</p>
                            <p className="text-xs font-mono text-muted-foreground truncate">@{user?.username}</p>
                        </div>

                        {navItems.map((item) => {
                            const Icon = item.icon;
                            return (
                                <NavLink
                                    key={item.to}
                                    to={item.to}
                                    end={item.end}
                                    onClick={() => setSidebarOpen(false)}
                                    className={({ isActive }) =>
                                        `w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors ${
                                            isActive
                                                ? 'bg-emerald-500/10 text-emerald-500 font-medium border border-emerald-500/20'
                                                : 'text-muted-foreground hover:text-foreground hover:bg-accent/60'
                                        }`
                                    }
                                >
                                    <span className="flex items-center gap-2.5">
                                        <Icon className="w-4 h-4" />
                                        {item.label}
                                    </span>
                                    {item.adminOnly && (
                                        <span className="text-[10px] font-mono opacity-70">admin</span>
                                    )}
                                </NavLink>
                            );
                        })}
                    </div>
                </aside>

                {/* Main Content */}
                <main className="flex-1 min-w-0">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
