import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { ArrowLeft, Eye, EyeOff, Loader2, Moon, Sun, UserPlus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../hooks/useTheme';

export default function RegisterPage() {
    const navigate = useNavigate();
    const { isAuthenticated, initializing, register } = useAuth();
    const { isDark, toggleTheme } = useTheme();

    const [form, setForm] = useState({
        fullname: '',
        username: '',
        email: '',
        password: '',
    });
    const [showPassword, setShowPassword] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [fieldErrors, setFieldErrors] = useState({});

    if (!initializing && isAuthenticated) {
        return <Navigate to="/dashboard" replace />;
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setErrorMessage('');
        setFieldErrors({});

        try {
            await register(form);
            navigate('/dashboard', { replace: true });
        } catch (err) {
            setErrorMessage(err.message || 'Registration failed');
            if (err.errors) setFieldErrors(err.errors);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen font-sans antialiased text-foreground bg-background bg-grid relative flex flex-col">
            <div className="noise-overlay" />
            <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/40 to-background pointer-events-none" />

            {/* Main Card */}
            <main className="relative z-10 flex-1 flex items-center justify-center px-6 py-12">
                <div className="w-full max-w-md animate-fade-in">
                    <div className="mb-8 text-left">
                        <h1 className="text-3xl font-bold tracking-tight mb-2">Create an account</h1>
                        <p className="text-sm text-muted-foreground">
                            Register as an author to manage articles, projects, and content.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-border bg-card/80 backdrop-blur-sm overflow-hidden shadow-xl">
                        {/* Window Header */}
                        <div className="relative flex items-center justify-center px-4 py-3 border-b border-border bg-zinc-200 dark:bg-muted/40">
                            <div className="absolute left-4 flex items-center gap-1.5">
                                <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                                <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                                <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
                            </div>
                            <span className="font-mono text-xs text-muted-foreground">auth/register</span>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            {errorMessage && (
                                <div className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-xs font-mono text-destructive dark:text-red-400">
                                    {errorMessage}
                                </div>
                            )}

                            <div className="space-y-1.5">
                                <label htmlFor="fullname" className="block text-xs font-mono text-muted-foreground uppercase tracking-wider">
                                    Full Name
                                </label>
                                <input
                                    id="fullname"
                                    type="text"
                                    required
                                    autoComplete="name"
                                    placeholder="Yazid Yusuf"
                                    value={form.fullname}
                                    onChange={(e) => setForm((prev) => ({ ...prev, fullname: e.target.value }))}
                                    className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-ring transition-shadow"
                                />
                                {fieldErrors.fullname && (
                                    <p className="text-xs font-mono text-red-500">{fieldErrors.fullname[0]}</p>
                                )}
                            </div>

                            <div className="space-y-1.5">
                                <label htmlFor="username" className="block text-xs font-mono text-muted-foreground uppercase tracking-wider">
                                    Username
                                </label>
                                <input
                                    id="username"
                                    type="text"
                                    required
                                    autoComplete="username"
                                    placeholder="yazid_yusuf"
                                    value={form.username}
                                    onChange={(e) => setForm((prev) => ({ ...prev, username: e.target.value }))}
                                    className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-ring transition-shadow"
                                />
                                <p className="text-[11px] font-mono text-muted-foreground/80">
                                    Letters, numbers, and underscores only (min. 3 chars).
                                </p>
                                {fieldErrors.username && (
                                    <p className="text-xs font-mono text-red-500">{fieldErrors.username[0]}</p>
                                )}
                            </div>

                            <div className="space-y-1.5">
                                <label htmlFor="email" className="block text-xs font-mono text-muted-foreground uppercase tracking-wider">
                                    Email
                                </label>
                                <input
                                    id="email"
                                    type="email"
                                    required
                                    autoComplete="email"
                                    placeholder="you@example.com"
                                    value={form.email}
                                    onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                                    className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-ring transition-shadow"
                                />
                                {fieldErrors.email && (
                                    <p className="text-xs font-mono text-red-500">{fieldErrors.email[0]}</p>
                                )}
                            </div>

                            <div className="space-y-1.5">
                                <label htmlFor="password" className="block text-xs font-mono text-muted-foreground uppercase tracking-wider">
                                    Password
                                </label>
                                <div className="relative">
                                    <input
                                        id="password"
                                        type={showPassword ? 'text' : 'password'}
                                        required
                                        minLength={8}
                                        autoComplete="new-password"
                                        placeholder="Minimum 8 characters"
                                        value={form.password}
                                        onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
                                        className="w-full h-10 pl-3 pr-10 rounded-md border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-ring transition-shadow"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword((prev) => !prev)}
                                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                                        aria-label="Toggle password visibility"
                                    >
                                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                    </button>
                                </div>
                                {fieldErrors.password && (
                                    <p className="text-xs font-mono text-red-500">{fieldErrors.password[0]}</p>
                                )}
                            </div>

                            <button
                                type="submit"
                                disabled={submitting}
                                className="w-full inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring h-10 px-6 bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 mt-2"
                            >
                                {submitting ? (
                                    <>
                                        <Loader2 className="w-4 h-4 animate-spin" />
                                        Creating account...
                                    </>
                                ) : (
                                    <>
                                        <UserPlus className="w-4 h-4" />
                                        Create Account
                                    </>
                                )}
                            </button>

                            <Link
                                to="/"
                                className="w-full inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring h-10 px-6 border border-input bg-background hover:bg-accent hover:text-accent-foreground"
                            >
                                <ArrowLeft className="w-4 h-4" />
                                Back
                            </Link>

                            <p className="text-center text-xs text-muted-foreground pt-2 border-t border-border/80">
                                Already have an account?{' '}
                                <Link to="/login" className="font-mono text-emerald-500 hover:underline">
                                    Sign In
                                </Link>
                            </p>
                        </form>
                    </div>
                </div>
            </main>

            {/* Floating Theme Toggle */}
            <button
                onClick={toggleTheme}
                type="button"
                aria-label="Toggle theme"
                className="fixed bottom-6 right-6 z-50 inline-flex items-center justify-center h-11 w-11 rounded-full border border-border bg-card/80 backdrop-blur-xl shadow-lg text-foreground hover:bg-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
                <Sun className={`h-5 w-5 transition-all ${isDark ? '-rotate-90 scale-0' : 'rotate-0 scale-100'}`} />
                <Moon className={`absolute h-5 w-5 transition-all ${isDark ? 'rotate-0 scale-100' : 'rotate-90 scale-0'}`} />
                <span className="sr-only">Toggle theme</span>
            </button>
        </div>
    );
}
