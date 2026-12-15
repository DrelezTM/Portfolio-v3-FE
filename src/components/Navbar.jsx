import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sun, Moon, Menu, X, LayoutDashboard } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
    const { isDark, toggleTheme } = useTheme();
    const { isAuthenticated } = useAuth();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
            <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2">
                    <img width="30px" src="/assets/ziids.webp" alt="Logo" />
                </Link>

                <div className="hidden md:flex items-center gap-8">
                    <a href="#about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">About</a>
                    <a href="#skills" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Skills</a>
                    <a href="#projects" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Projects</a>
                    <a href="#journey" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Journey</a>
                    <a href="#certificates" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Certificates</a>
                    <a href="#articles" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Articles</a>
                    <a href="#contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Contact</a>
                </div>

                <div className="flex items-center gap-2 sm:gap-3">
                    {isAuthenticated && (
                        <Link
                            to="/dashboard"
                            className="hidden sm:inline-flex items-center gap-1.5 h-9 px-3.5 rounded-md border border-border bg-card/50 text-xs font-mono text-foreground hover:bg-accent transition-colors"
                        >
                            <LayoutDashboard className="w-3.5 h-3.5 text-emerald-500" />
                            Dashboard
                        </Link>
                    )}

                    <button
                        onClick={toggleTheme}
                        className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-9 w-9 p-0 relative"
                        type="button"
                    >
                        <Sun className={`h-[1.2rem] w-[1.2rem] transition-all ${isDark ? '-rotate-90 scale-0' : 'rotate-0 scale-100'}`} />
                        <Moon className={`absolute h-[1.2rem] w-[1.2rem] transition-all ${isDark ? 'rotate-0 scale-100' : 'rotate-90 scale-0'}`} />
                        <span className="sr-only">Toggle theme</span>
                    </button>

                    {/* Mobile Menu Toggle Button */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="inline-flex md:hidden items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-9 w-9 p-0"
                        type="button"
                    >
                        <Menu className={`h-5 w-5 transition-all ${isMenuOpen ? 'hidden' : 'rotate-0 scale-100'}`} />
                        <X className={`h-5 w-5 transition-all ${isMenuOpen ? 'rotate-0 scale-100' : 'hidden'}`} />
                        <span className="sr-only">Toggle menu</span>
                    </button>
                </div>
            </div>

            {/* Collapsible Mobile Menu */}
            <div className={`${isMenuOpen ? 'flex' : 'hidden'} md:hidden border-t border-border/50 bg-background/95 backdrop-blur-xl px-6 py-4 flex-col gap-4`}>
                <a href="#about" onClick={() => setIsMenuOpen(false)} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2 border-b border-border/20">About</a>
                <a href="#skills" onClick={() => setIsMenuOpen(false)} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2 border-b border-border/20">Skills</a>
                <a href="#projects" onClick={() => setIsMenuOpen(false)} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2 border-b border-border/20">Projects</a>
                <a href="#journey" onClick={() => setIsMenuOpen(false)} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2 border-b border-border/20">Journey</a>
                <a href="#certificates" onClick={() => setIsMenuOpen(false)} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2 border-b border-border/20">Certificates</a>
                <a href="#articles" onClick={() => setIsMenuOpen(false)} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2 border-b border-border/20">Articles</a>
                <a href="#contact" onClick={() => setIsMenuOpen(false)} className={`text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2 ${isAuthenticated ? 'border-b border-border/20' : ''}`}>Contact</a>
                {isAuthenticated && (
                    <Link
                        to="/dashboard"
                        onClick={() => setIsMenuOpen(false)}
                        className="text-sm font-mono font-medium text-emerald-500 hover:underline py-2"
                    >
                        Dashboard
                    </Link>
                )}
            </div>
        </nav>
    );
}
