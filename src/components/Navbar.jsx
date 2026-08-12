import { useState, useEffect } from 'react';

export default function Navbar() {
    const [isDark, setIsDark] = useState(true);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const theme = localStorage.getItem('theme');
        const html = document.documentElement;
        if (theme === 'light') {
            setIsDark(false);
            html.classList.remove('dark');
        } else {
            setIsDark(true);
            html.classList.add('dark');
        }
    }, []);

    const toggleTheme = () => {
        const html = document.documentElement;
        if (isDark) {
            html.classList.remove('dark');
            localStorage.setItem('theme', 'light');
            setIsDark(false);
        } else {
            html.classList.add('dark');
            localStorage.setItem('theme', 'dark');
            setIsDark(true);
        }
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
            <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <img width="30px" src="./assets/ziids.svg" alt="Logo" />
                </div>

                <div className="hidden md:flex items-center gap-8">
                    <a href="#about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">About</a>
                    <a href="#skills" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Skills</a>
                    <a href="#projects" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Projects</a>
                    <a href="#journey" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Journey</a>
                    <a href="#certificates" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Certificates</a>
                    <a href="#articles" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Articles</a>
                    <a href="#contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Contact</a>
                </div>

                <div className="flex items-center gap-3">
                    <button onClick={toggleTheme}
                        className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-9 w-9 p-0"
                        type="button">
                        <svg
                            className={`h-[1.2rem] w-[1.2rem] transition-all ${isDark ? '-rotate-90 scale-0' : 'rotate-0 scale-100'}`}
                            xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5"
                            stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round"
                                d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
                        </svg>
                        <svg
                            className={`absolute h-[1.2rem] w-[1.2rem] transition-all ${isDark ? 'rotate-0 scale-100' : 'rotate-90 scale-0'}`}
                            xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5"
                            stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round"
                                d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
                        </svg>
                        <span className="sr-only">Toggle theme</span>
                    </button>

                    {/* Mobile Menu Toggle Button */}
                    <button onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="inline-flex md:hidden items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-9 w-9 p-0"
                        type="button">
                        <svg className={`h-5 w-5 transition-all ${isMenuOpen ? 'hidden' : 'rotate-0 scale-100'}`}
                            xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5"
                            stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round"
                                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                        </svg>
                        <svg className={`h-5 w-5 transition-all ${isMenuOpen ? 'rotate-0 scale-100' : 'hidden'}`}
                            xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5"
                            stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                        <span className="sr-only">Toggle menu</span>
                    </button>
                </div>
            </div>

            {/* Collapsible Mobile Menu */}
            <div className={`${isMenuOpen ? 'flex' : 'hidden'} md:hidden border-t border-border/50 bg-background/95 backdrop-blur-xl px-6 py-4 flex-col gap-4`}>
                <a href="#about" onClick={() => setIsMenuOpen(false)}
                    className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2 border-b border-border/20">About</a>
                <a href="#skills" onClick={() => setIsMenuOpen(false)}
                    className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2 border-b border-border/20">Skills</a>
                <a href="#projects" onClick={() => setIsMenuOpen(false)}
                    className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2 border-b border-border/20">Projects</a>
                <a href="#journey" onClick={() => setIsMenuOpen(false)}
                    className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2 border-b border-border/20">Journey</a>
                <a href="#certificates" onClick={() => setIsMenuOpen(false)}
                    className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2 border-b border-border/20">Certificates</a>
                <a href="#articles" onClick={() => setIsMenuOpen(false)}
                    className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2 border-b border-border/20">Articles</a>
                <a href="#contact" onClick={() => setIsMenuOpen(false)}
                    className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2">Contact</a>
            </div>
        </nav>
    );
}