import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import Footer from './Footer';

const LINKS = [
    { to: '/', label: 'Home', end: true },
    { to: '/articles', label: 'Articles' },
    { to: '/categories', label: 'Categories' },
    { to: '/tags', label: 'Tags' },
    { to: '/technologies', label: 'Technologies' },
];

export default function PublicLayout({ children }) {
    const { isDark, toggleTheme } = useTheme();
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <div className="min-h-screen font-sans antialiased text-foreground bg-background bg-grid relative flex flex-col">
            <div className="noise-overlay" />

            {/* Top Navbar */}
            <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
                <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-2">
                        <img width="30px" src="/assets/ziids.webp" alt="Logo" />
                    </Link>

                    <div className="hidden md:flex items-center gap-8">
                        {LINKS.map((item) => (
                            <NavLink
                                key={item.to}
                                to={item.to}
                                end={item.end}
                                className={({ isActive }) =>
                                    `text-sm transition-colors ${
                                        isActive
                                            ? 'text-emerald-500 font-medium'
                                            : 'text-muted-foreground hover:text-foreground'
                                    }`
                                }
                            >
                                {item.label}
                            </NavLink>
                        ))}
                    </div>

                    <div className="flex items-center gap-2 sm:gap-3">
                        <button
                            onClick={toggleTheme}
                            className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground h-9 w-9 p-0 relative"
                            type="button"
                        >
                            <Sun className={`h-[1.2rem] w-[1.2rem] transition-all ${isDark ? '-rotate-90 scale-0' : 'rotate-0 scale-100'}`} />
                            <Moon className={`absolute h-[1.2rem] w-[1.2rem] transition-all ${isDark ? 'rotate-0 scale-100' : 'rotate-90 scale-0'}`} />
                            <span className="sr-only">Toggle theme</span>
                        </button>

                        <button
                            onClick={() => setMenuOpen((prev) => !prev)}
                            className="inline-flex md:hidden items-center justify-center rounded-md hover:bg-accent hover:text-accent-foreground h-9 w-9 p-0"
                            type="button"
                        >
                            <Menu className={`h-5 w-5 ${menuOpen ? 'hidden' : 'block'}`} />
                            <X className={`h-5 w-5 ${menuOpen ? 'block' : 'hidden'}`} />
                            <span className="sr-only">Toggle menu</span>
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                <div
                    className={`${
                        menuOpen ? 'flex' : 'hidden'
                    } md:hidden border-t border-border/50 bg-background/95 backdrop-blur-xl px-6 py-4 flex-col gap-3`}
                >
                    {LINKS.map((item, idx) => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            end={item.end}
                            onClick={() => setMenuOpen(false)}
                            className={({ isActive }) =>
                                `text-sm font-medium transition-colors py-2 ${
                                    idx < LINKS.length - 1 ? 'border-b border-border/20' : ''
                                } ${
                                    isActive
                                        ? 'text-emerald-500'
                                        : 'text-muted-foreground hover:text-foreground'
                                }`
                            }
                        >
                            {item.label}
                        </NavLink>
                    ))}
                </div>
            </nav>

            <main className="relative z-10 flex-1 pt-28 pb-24">{children}</main>

            <Footer />
        </div>
    );
}
