export default function Certificates() {
  return (
    <>
    <section id="certificates" className="relative py-24 border-t border-border bg-blueprint">
        <div className="max-w-6xl mx-auto px-6">
            <div className="mb-16 text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-card/50 mb-6">
                    <span className="text-xs font-mono text-emerald-500">04 — Certificates</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2 typewriter-trigger">Achievements &
                    certifications</h2>
                <p className="text-sm text-muted-foreground max-w-2xl font-normal">Competitions, training, and
                    certifications I've completed.</p>
            </div>

            {/* Filter Buttons */}
            <div className="flex flex-wrap gap-2 mb-12" id="certificate-filters">
                <button data-filter="all"
                    className="cert-filter-btn px-4 py-2 text-xs font-mono rounded-md border border-primary bg-primary text-primary-foreground transition-all duration-300">
                    All
                </button>
                <button data-filter="competition"
                    className="cert-filter-btn px-4 py-2 text-xs font-mono rounded-md border border-border bg-card text-muted-foreground hover:text-foreground hover:bg-accent transition-all duration-300">
                    Competition
                </button>
                <button data-filter="training"
                    className="cert-filter-btn px-4 py-2 text-xs font-mono rounded-md border border-border bg-card text-muted-foreground hover:text-foreground hover:bg-accent transition-all duration-300">
                    Training
                </button>
            </div>

            {/* Certificates Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" id="certificates-grid">
                {/* Certificate: Understanding of HTML */}
                <div data-category="training"
                    className="cert-item group card-hover glow rounded-xl border border-border bg-card overflow-hidden flex flex-col justify-between transition-all duration-300 h-full p-6">
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <span
                                className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-500 uppercase tracking-wider">Training</span>
                            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                                <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" strokeWidth="2"
                                    viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
                                    <path
                                        d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                                </svg>
                            </div>
                        </div>
                        <h3 className="text-base font-semibold mb-2 group-hover:text-primary transition-colors">
                            Understanding of HTML</h3>
                        <p className="text-sm text-muted-foreground mb-4">Sololearn · May 2021</p>
                    </div>
                    <div className="pt-4 border-t border-border/50 mt-auto flex items-center justify-between">
                        <a href="https://drive.google.com/file/d/11_-HFzPvImdAAx_-WxvIBFI0zcmJ0UAA/view?usp=sharing"
                            target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline">
                            View certificate
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2"
                                viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round"
                                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                        </a>
                    </div>
                </div>

                {/* Certificate: Understanding of JavaScript */}
                <div data-category="training"
                    className="cert-item group card-hover glow rounded-xl border border-border bg-card overflow-hidden flex flex-col justify-between transition-all duration-300 h-full p-6">
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <span
                                className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-500 uppercase tracking-wider">Training</span>
                            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                                <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" strokeWidth="2"
                                    viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
                                    <path
                                        d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                                </svg>
                            </div>
                        </div>
                        <h3 className="text-base font-semibold mb-2 group-hover:text-primary transition-colors">
                            Understanding of JavaScript</h3>
                        <p className="text-sm text-muted-foreground mb-4">Sololearn · May 2021</p>
                    </div>
                    <div className="pt-4 border-t border-border/50 mt-auto flex items-center justify-between">
                        <a href="https://drive.google.com/file/d/1hEWMmgUBSlE8WnucMmuFrK6H3q4icEVU/view?usp=sharing"
                            target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline">
                            View certificate
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2"
                                viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round"
                                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                        </a>
                    </div>
                </div>

                {/* Certificate: Understanding of PHP */}
                <div data-category="training"
                    className="cert-item group card-hover glow rounded-xl border border-border bg-card overflow-hidden flex flex-col justify-between transition-all duration-300 h-full p-6">
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <span
                                className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-500 uppercase tracking-wider">Training</span>
                            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                                <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" strokeWidth="2"
                                    viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
                                    <path
                                        d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                                </svg>
                            </div>
                        </div>
                        <h3 className="text-base font-semibold mb-2 group-hover:text-primary transition-colors">
                            Understanding of PHP</h3>
                        <p className="text-sm text-muted-foreground mb-4">Sololearn · May 2021</p>
                    </div>
                    <div className="pt-4 border-t border-border/50 mt-auto flex items-center justify-between">
                        <a href="https://drive.google.com/file/d/1LRuTV1rPlKnoyeMLDOqJvteEb-0maNm9/view?usp=sharing"
                            target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline">
                            View certificate
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2"
                                viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round"
                                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                        </a>
                    </div>
                </div>

                {/* Certificate: Understanding of CSS */}
                <div data-category="training"
                    className="cert-item group card-hover glow rounded-xl border border-border bg-card overflow-hidden flex flex-col justify-between transition-all duration-300 h-full p-6">
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <span
                                className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-500 uppercase tracking-wider">Training</span>
                            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                                <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" strokeWidth="2"
                                    viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
                                    <path
                                        d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                                </svg>
                            </div>
                        </div>
                        <h3 className="text-base font-semibold mb-2 group-hover:text-primary transition-colors">
                            Understanding of CSS</h3>
                        <p className="text-sm text-muted-foreground mb-4">Sololearn · Februari 2022</p>
                    </div>
                    <div className="pt-4 border-t border-border/50 mt-auto flex items-center justify-between">
                        <a href="https://drive.google.com/file/d/1T7vTuaxWpEMbZ8ZtLk264bDfkDf_5uJG/view?usp=sharing"
                            target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline">
                            View certificate
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2"
                                viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round"
                                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                        </a>
                    </div>
                </div>

                {/* Certificate: Understanding of Python for Beginners */}
                <div data-category="training"
                    className="cert-item group card-hover glow rounded-xl border border-border bg-card overflow-hidden flex flex-col justify-between transition-all duration-300 h-full p-6">
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <span
                                className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-500 uppercase tracking-wider">Training</span>
                            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                                <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" strokeWidth="2"
                                    viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
                                    <path
                                        d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                                </svg>
                            </div>
                        </div>
                        <h3 className="text-base font-semibold mb-2 group-hover:text-primary transition-colors">
                            Understanding of Python for Beginners</h3>
                        <p className="text-sm text-muted-foreground mb-4">Sololearn · Februari 2022</p>
                    </div>
                    <div className="pt-4 border-t border-border/50 mt-auto flex items-center justify-between">
                        <a href="https://drive.google.com/file/d/1oUHhzt1Ovl2CFUPksA9vApw26PRCieBj/view?usp=sharing"
                            target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline">
                            View certificate
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2"
                                viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round"
                                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                        </a>
                    </div>
                </div>

                {/* Certificate: Medali Emas Informatika Tingkat SMA/K 2023 - Olimpiade Nasional Sains dan Bahasa (ONSB) */}
                <div data-category="competition"
                    className="cert-item group card-hover glow rounded-xl border border-border bg-card overflow-hidden flex flex-col justify-between transition-all duration-300 h-full p-6">
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <span
                                className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-amber-500/10 text-amber-500 uppercase tracking-wider">Competition</span>
                            <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center">
                                <svg className="w-4 h-4 text-amber-500" fill="none" stroke="currentColor" strokeWidth="2"
                                    viewBox="0 0 24 24">
                                    <circle cx="12" cy="8" r="7"></circle>
                                    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
                                </svg>
                            </div>
                        </div>
                        <h3 className="text-base font-semibold mb-2 group-hover:text-primary transition-colors">Medali Emas
                            Informatika Tingkat SMA/K 2023 - Olimpiade Nasional Sains dan Bahasa (ONSB)</h3>
                        <p className="text-sm text-muted-foreground mb-4">Braindicator Indonesia · Januari 2023</p>
                    </div>
                    <div className="pt-4 border-t border-border/50 mt-auto flex items-center justify-between">
                        <a href="https://drive.google.com/file/d/1GZZFCu0Hc5FrfMy2atRglxYnFdpmrfvS/view?usp=drive_link"
                            target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline">
                            View certificate
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2"
                                viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round"
                                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                        </a>
                    </div>
                </div>

                {/* Certificate: Belajar Dasar Pemrograman Web */}
                <div data-category="training"
                    className="cert-item group card-hover glow rounded-xl border border-border bg-card overflow-hidden flex flex-col justify-between transition-all duration-300 h-full p-6">
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <span
                                className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-500 uppercase tracking-wider">Training</span>
                            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                                <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" strokeWidth="2"
                                    viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
                                    <path
                                        d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                                </svg>
                            </div>
                        </div>
                        <h3 className="text-base font-semibold mb-2 group-hover:text-primary transition-colors">Belajar
                            Dasar Pemrograman Web</h3>
                        <p className="text-sm text-muted-foreground mb-4">Dicoding · Desember 2023</p>
                    </div>
                    <div className="pt-4 border-t border-border/50 mt-auto flex items-center justify-between">
                        <a href="https://drive.google.com/file/d/1-i0M4jPQd2IqQDbuzdZncTLpdKj8XrLS/view?usp=sharing"
                            target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline">
                            View certificate
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2"
                                viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round"
                                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                        </a>
                    </div>
                </div>

                {/* Certificate: Data Science Fundamental */}
                <div data-category="training"
                    className="cert-item group card-hover glow rounded-xl border border-border bg-card overflow-hidden flex flex-col justify-between transition-all duration-300 h-full p-6">
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <span
                                className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-500 uppercase tracking-wider">Training</span>
                            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                                <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" strokeWidth="2"
                                    viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
                                    <path
                                        d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                                </svg>
                            </div>
                        </div>
                        <h3 className="text-base font-semibold mb-2 group-hover:text-primary transition-colors">Data Science
                            Fundamental</h3>
                        <p className="text-sm text-muted-foreground mb-4">DQLab · Desember 2023</p>
                    </div>
                    <div className="pt-4 border-t border-border/50 mt-auto flex items-center justify-between">
                        <a href="https://drive.google.com/file/d/1nIAVJiRsED9Vcxrf2oZrZftpYcGXfB3e/view?usp=drive_link"
                            target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline">
                            View certificate
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2"
                                viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round"
                                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                        </a>
                    </div>
                </div>

                {/* Certificate: Fundamental SQL Using SELECT Statement */}
                <div data-category="training"
                    className="cert-item group card-hover glow rounded-xl border border-border bg-card overflow-hidden flex flex-col justify-between transition-all duration-300 h-full p-6">
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <span
                                className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-500 uppercase tracking-wider">Training</span>
                            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                                <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" strokeWidth="2"
                                    viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
                                    <path
                                        d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                                </svg>
                            </div>
                        </div>
                        <h3 className="text-base font-semibold mb-2 group-hover:text-primary transition-colors">Fundamental
                            SQL Using SELECT Statement</h3>
                        <p className="text-sm text-muted-foreground mb-4">DQLab · Desember 2023</p>
                    </div>
                    <div className="pt-4 border-t border-border/50 mt-auto flex items-center justify-between">
                        <a href="https://drive.google.com/file/d/1-kqJOQFOz8eJM1jaD1JmC8jKq1nqMNjC/view?usp=drive_link"
                            target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline">
                            View certificate
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2"
                                viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round"
                                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                        </a>
                    </div>
                </div>

                {/* Certificate: Python Fundamental for Data Science */}
                <div data-category="training"
                    className="cert-item group card-hover glow rounded-xl border border-border bg-card overflow-hidden flex flex-col justify-between transition-all duration-300 h-full p-6">
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <span
                                className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-500 uppercase tracking-wider">Training</span>
                            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                                <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" strokeWidth="2"
                                    viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
                                    <path
                                        d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                                </svg>
                            </div>
                        </div>
                        <h3 className="text-base font-semibold mb-2 group-hover:text-primary transition-colors">Python
                            Fundamental for Data Science</h3>
                        <p className="text-sm text-muted-foreground mb-4">DQLab · Desember 2023</p>
                    </div>
                    <div className="pt-4 border-t border-border/50 mt-auto flex items-center justify-between">
                        <a href="https://drive.google.com/file/d/1WOscbPFtTlVgmy2a9VGvaMRvzSACNb5A/view?usp=sharing"
                            target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline">
                            View certificate
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2"
                                viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round"
                                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                        </a>
                    </div>
                </div>

                {/* Certificate: R Fundamental for Data Science */}
                <div data-category="training"
                    className="cert-item group card-hover glow rounded-xl border border-border bg-card overflow-hidden flex flex-col justify-between transition-all duration-300 h-full p-6">
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <span
                                className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-500 uppercase tracking-wider">Training</span>
                            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                                <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" strokeWidth="2"
                                    viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
                                    <path
                                        d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                                </svg>
                            </div>
                        </div>
                        <h3 className="text-base font-semibold mb-2 group-hover:text-primary transition-colors">R
                            Fundamental for Data Science</h3>
                        <p className="text-sm text-muted-foreground mb-4">DQLab · Desember 2023</p>
                    </div>
                    <div className="pt-4 border-t border-border/50 mt-auto flex items-center justify-between">
                        <a href="https://drive.google.com/file/d/1CuSRoVHl5RmNNEAxuVWJBpZeXh51_3qS/view?usp=sharing"
                            target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline">
                            View certificate
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2"
                                viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round"
                                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                        </a>
                    </div>
                </div>

                {/* Certificate: Medali Emas Informatika Tingkat SMA/K 2025 - Indonesian Science and Student Olympiad (ISSA) */}
                <div data-category="competition"
                    className="cert-item group card-hover glow rounded-xl border border-border bg-card overflow-hidden flex flex-col justify-between transition-all duration-300 h-full p-6">
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <span
                                className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-amber-500/10 text-amber-500 uppercase tracking-wider">Competition</span>
                            <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center">
                                <svg className="w-4 h-4 text-amber-500" fill="none" stroke="currentColor" strokeWidth="2"
                                    viewBox="0 0 24 24">
                                    <circle cx="12" cy="8" r="7"></circle>
                                    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
                                </svg>
                            </div>
                        </div>
                        <h3 className="text-base font-semibold mb-2 group-hover:text-primary transition-colors">Medali Emas
                            Informatika Tingkat SMA/K 2025 - Indonesian Science and Student Olympiad (ISSA)</h3>
                        <p className="text-sm text-muted-foreground mb-4">Academy Berprestasi ID · Maret 2024</p>
                    </div>
                    <div className="pt-4 border-t border-border/50 mt-auto flex items-center justify-between">
                        <a href="https://drive.google.com/file/d/1F8XSsLfq0cQSKJC6UCiw-tGIxsuxmI1V/view?usp=drive_link"
                            target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline">
                            View certificate
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2"
                                viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round"
                                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                        </a>
                    </div>
                </div>

                {/* Certificate: Juara 1 Web Technologies 2024 - LKS Kab Bekasi */}
                <div data-category="competition"
                    className="cert-item group card-hover glow rounded-xl border border-border bg-card overflow-hidden flex flex-col justify-between transition-all duration-300 h-full p-6">
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <span
                                className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-amber-500/10 text-amber-500 uppercase tracking-wider">Competition</span>
                            <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center">
                                <svg className="w-4 h-4 text-amber-500" fill="none" stroke="currentColor" strokeWidth="2"
                                    viewBox="0 0 24 24">
                                    <circle cx="12" cy="8" r="7"></circle>
                                    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
                                </svg>
                            </div>
                        </div>
                        <h3 className="text-base font-semibold mb-2 group-hover:text-primary transition-colors">Juara 1 Web
                            Technologies 2024 - LKS Kab Bekasi</h3>
                        <p className="text-sm text-muted-foreground mb-4">West Java Provincial Education Office & Bekasi
                            Regency RPL Teacher Council (MGMP) · April 2024</p>
                    </div>
                    <div className="pt-4 border-t border-border/50 mt-auto flex items-center justify-between">
                        <a href="https://drive.google.com/file/d/10uiUvHjrWT6k9Y-WJxUTO3vGqO3xvkNf/view?usp=drive_link"
                            target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline">
                            View certificate
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2"
                                viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round"
                                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                        </a>
                    </div>
                </div>

                {/* Certificate: Juara 1 Projek Karya Syntax - SMK Telekomunikasi Telesandi Bekasi */}
                <div data-category="competition"
                    className="cert-item group card-hover glow rounded-xl border border-border bg-card overflow-hidden flex flex-col justify-between transition-all duration-300 h-full p-6">
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <span
                                className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-amber-500/10 text-amber-500 uppercase tracking-wider">Competition</span>
                            <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center">
                                <svg className="w-4 h-4 text-amber-500" fill="none" stroke="currentColor" strokeWidth="2"
                                    viewBox="0 0 24 24">
                                    <circle cx="12" cy="8" r="7"></circle>
                                    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
                                </svg>
                            </div>
                        </div>
                        <h3 className="text-base font-semibold mb-2 group-hover:text-primary transition-colors">Juara 1
                            Projek Karya Syntax - SMK Telekomunikasi Telesandi Bekasi</h3>
                        <p className="text-sm text-muted-foreground mb-4">Syntax Community · April 2024</p>
                    </div>
                    <div className="pt-4 border-t border-border/50 mt-auto flex items-center justify-between">
                        <a href="https://drive.google.com/file/d/1ZFF-QmMpV9PRj65eAu1E7DwM-LGwriLU/view?usp=drive_link"
                            target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline">
                            View certificate
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2"
                                viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round"
                                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                        </a>
                    </div>
                </div>

                {/* Certificate: Juara 4 Web Technologies 2024 - LKS Prov Jawa Barat */}
                <div data-category="competition"
                    className="cert-item group card-hover glow rounded-xl border border-border bg-card overflow-hidden flex flex-col justify-between transition-all duration-300 h-full p-6">
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <span
                                className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-amber-500/10 text-amber-500 uppercase tracking-wider">Competition</span>
                            <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center">
                                <svg className="w-4 h-4 text-amber-500" fill="none" stroke="currentColor" strokeWidth="2"
                                    viewBox="0 0 24 24">
                                    <circle cx="12" cy="8" r="7"></circle>
                                    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
                                </svg>
                            </div>
                        </div>
                        <h3 className="text-base font-semibold mb-2 group-hover:text-primary transition-colors">Juara 4 Web
                            Technologies 2024 - LKS Prov Jawa Barat</h3>
                        <p className="text-sm text-muted-foreground mb-4">West Java Provincial Education Office · Juni 2024
                        </p>
                    </div>
                    <div className="pt-4 border-t border-border/50 mt-auto flex items-center justify-between">
                        <a href="https://drive.google.com/file/d/1ZBzCLB5Ro0rCX-lRfDXIPBjgyRWbtKrd/view?usp=drive_link"
                            target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline">
                            View certificate
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2"
                                viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round"
                                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                        </a>
                    </div>
                </div>

                {/* Certificate: Juara 3 Web Technologies 2025 - LKS Kab Bekasi */}
                <div data-category="competition"
                    className="cert-item group card-hover glow rounded-xl border border-border bg-card overflow-hidden flex flex-col justify-between transition-all duration-300 h-full p-6">
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <span
                                className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-amber-500/10 text-amber-500 uppercase tracking-wider">Competition</span>
                            <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center">
                                <svg className="w-4 h-4 text-amber-500" fill="none" stroke="currentColor" strokeWidth="2"
                                    viewBox="0 0 24 24">
                                    <circle cx="12" cy="8" r="7"></circle>
                                    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
                                </svg>
                            </div>
                        </div>
                        <h3 className="text-base font-semibold mb-2 group-hover:text-primary transition-colors">Juara 3 Web
                            Technologies 2025 - LKS Kab Bekasi</h3>
                        <p className="text-sm text-muted-foreground mb-4">West Java Provincial Education Office & Bekasi
                            Regency RPL Teacher Council (MGMP) · Februari 2025</p>
                    </div>
                    <div className="pt-4 border-t border-border/50 mt-auto flex items-center justify-between">
                        <a href="https://drive.google.com/file/d/1-tfObvEhM0fjn_ilPNeq9R_cXqCjx5op/view?usp=drive_link"
                            target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline">
                            View certificate
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2"
                                viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round"
                                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                        </a>
                    </div>
                </div>

                {/* Certificate: Belajar Dasar AI */}
                <div data-category="training"
                    className="cert-item group card-hover glow rounded-xl border border-border bg-card overflow-hidden flex flex-col justify-between transition-all duration-300 h-full p-6">
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <span
                                className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-500 uppercase tracking-wider">Training</span>
                            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                                <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" strokeWidth="2"
                                    viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
                                    <path
                                        d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                                </svg>
                            </div>
                        </div>
                        <h3 className="text-base font-semibold mb-2 group-hover:text-primary transition-colors">Belajar
                            Dasar AI</h3>
                        <p className="text-sm text-muted-foreground mb-4">Dicoding · Oktober 2025</p>
                    </div>
                    <div className="pt-4 border-t border-border/50 mt-auto flex items-center justify-between">
                        <a href="https://drive.google.com/file/d/1-pA_qhnTchqZTdJZ8V10TlA7LC-B6juL/view?usp=sharing"
                            target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline">
                            View certificate
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2"
                                viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round"
                                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                        </a>
                    </div>
                </div>

                {/* Certificate: Memulai Pemrograman dengan Python */}
                <div data-category="training"
                    className="cert-item group card-hover glow rounded-xl border border-border bg-card overflow-hidden flex flex-col justify-between transition-all duration-300 h-full p-6">
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <span
                                className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-500 uppercase tracking-wider">Training</span>
                            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                                <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" strokeWidth="2"
                                    viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
                                    <path
                                        d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                                </svg>
                            </div>
                        </div>
                        <h3 className="text-base font-semibold mb-2 group-hover:text-primary transition-colors">Memulai
                            Pemrograman dengan Python</h3>
                        <p className="text-sm text-muted-foreground mb-4">Dicoding · Oktober 2025</p>
                    </div>
                    <div className="pt-4 border-t border-border/50 mt-auto flex items-center justify-between">
                        <a href="https://drive.google.com/file/d/14rJfpknjiWjPL5-mdlmG4GNtVi6JJEp-/view?usp=sharing"
                            target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline">
                            View certificate
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2"
                                viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round"
                                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                        </a>
                    </div>
                </div>

                {/* Certificate: Social Media Management untuk Brand Digital Micro Skill */}
                <div data-category="training"
                    className="cert-item group card-hover glow rounded-xl border border-border bg-card overflow-hidden flex flex-col justify-between transition-all duration-300 h-full p-6">
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <span
                                className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-500 uppercase tracking-wider">Training</span>
                            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                                <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" strokeWidth="2"
                                    viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
                                    <path
                                        d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                                </svg>
                            </div>
                        </div>
                        <h3 className="text-base font-semibold mb-2 group-hover:text-primary transition-colors">Social Media
                            Management untuk Brand Digital Micro Skill</h3>
                        <p className="text-sm text-muted-foreground mb-4">Pusat Pengembangan Literasi Digital (Komdigi) ·
                            Oktober 2025</p>
                    </div>
                    <div className="pt-4 border-t border-border/50 mt-auto flex items-center justify-between">
                        <a href="https://drive.google.com/file/d/1wONfE-nqjITIpS3ee9m_f31c_ENFMbDW/view?usp=sharing"
                            target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline">
                            View certificate
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2"
                                viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round"
                                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                        </a>
                    </div>
                </div>

                {/* Certificate: Juara 1 Hackathon CSFest 2025 - CSFEST 2025 */}
                <div data-category="competition"
                    className="cert-item group card-hover glow rounded-xl border border-border bg-card overflow-hidden flex flex-col justify-between transition-all duration-300 h-full p-6">
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <span
                                className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-amber-500/10 text-amber-500 uppercase tracking-wider">Competition</span>
                            <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center">
                                <svg className="w-4 h-4 text-amber-500" fill="none" stroke="currentColor" strokeWidth="2"
                                    viewBox="0 0 24 24">
                                    <circle cx="12" cy="8" r="7"></circle>
                                    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
                                </svg>
                            </div>
                        </div>
                        <h3 className="text-base font-semibold mb-2 group-hover:text-primary transition-colors">Juara 1
                            Hackathon CSFest 2025 - CSFEST 2025</h3>
                        <p className="text-sm text-muted-foreground mb-4">HIMATIK Politeknik Negeri Jakarta · November 2025
                        </p>
                    </div>
                    <div className="pt-4 border-t border-border/50 mt-auto flex items-center justify-between">
                        <a href="https://drive.google.com/file/d/1btArXFZHrg7p72et7BHkWn28sZrI5VmA/view?usp=drive_link"
                            target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline">
                            View certificate
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2"
                                viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round"
                                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                        </a>
                    </div>
                </div>

                {/* Certificate: Computer Hardware Basics */}
                <div data-category="training"
                    className="cert-item group card-hover glow rounded-xl border border-border bg-card overflow-hidden flex flex-col justify-between transition-all duration-300 h-full p-6">
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <span
                                className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-500 uppercase tracking-wider">Training</span>
                            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                                <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" strokeWidth="2"
                                    viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
                                    <path
                                        d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                                </svg>
                            </div>
                        </div>
                        <h3 className="text-base font-semibold mb-2 group-hover:text-primary transition-colors">Computer
                            Hardware Basics</h3>
                        <p className="text-sm text-muted-foreground mb-4">Cisco Networking Academy & Politeknik Negeri
                            Jakarta · November 2025</p>
                    </div>
                    <div className="pt-4 border-t border-border/50 mt-auto flex items-center justify-between">
                        <a href="https://drive.google.com/file/d/1wgQXl1OtBom1MXjw5zZk3VeMUzo3JlUU/view?usp=sharing"
                            target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline">
                            View certificate
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2"
                                viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round"
                                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                        </a>
                    </div>
                </div>

                {/* Certificate: Kecerdasan Buatan (AI) untuk Pemula */}
                <div data-category="training"
                    className="cert-item group card-hover glow rounded-xl border border-border bg-card overflow-hidden flex flex-col justify-between transition-all duration-300 h-full p-6">
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <span
                                className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-500 uppercase tracking-wider">Training</span>
                            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                                <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" strokeWidth="2"
                                    viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
                                    <path
                                        d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                                </svg>
                            </div>
                        </div>
                        <h3 className="text-base font-semibold mb-2 group-hover:text-primary transition-colors">Kecerdasan
                            Buatan (AI) untuk Pemula</h3>
                        <p className="text-sm text-muted-foreground mb-4">HP Life · April 2026</p>
                    </div>
                    <div className="pt-4 border-t border-border/50 mt-auto flex items-center justify-between">
                        <a href="https://drive.google.com/file/d/1PeffJjx-JjNI20aTDcnHheIazEipaiPB/view?usp=sharing"
                            target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline">
                            View certificate
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2"
                                viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round"
                                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                        </a>
                    </div>
                </div>

                {/* Certificate: Python Essentials 1 */}
                <div data-category="training"
                    className="cert-item group card-hover glow rounded-xl border border-border bg-card overflow-hidden flex flex-col justify-between transition-all duration-300 h-full p-6">
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <span
                                className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-500 uppercase tracking-wider">Training</span>
                            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                                <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" strokeWidth="2"
                                    viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
                                    <path
                                        d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                                </svg>
                            </div>
                        </div>
                        <h3 className="text-base font-semibold mb-2 group-hover:text-primary transition-colors">Python Essentials 1</h3>
                        <p className="text-sm text-muted-foreground mb-4">Cisco Networking Academy & Python Institute · May 2026</p>
                    </div>
                    <div className="pt-4 border-t border-border/50 mt-auto flex items-center justify-between">
                        <a href="https://drive.google.com/file/d/1uERbDJsHXs9m63el89YHReoyd4zWdQrb/view?usp=sharing"
                            target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline">
                            View certificate
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2"
                                viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round"
                                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                        </a>
                    </div>
                </div>

                {/* Certificate: JavaScript Essentials 1 */}
                <div data-category="training"
                    className="cert-item group card-hover glow rounded-xl border border-border bg-card overflow-hidden flex flex-col justify-between transition-all duration-300 h-full p-6">
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <span
                                className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-500 uppercase tracking-wider">Training</span>
                            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                                <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" strokeWidth="2"
                                    viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
                                    <path
                                        d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                                </svg>
                            </div>
                        </div>
                        <h3 className="text-base font-semibold mb-2 group-hover:text-primary transition-colors">JavaScript Essentials 1</h3>
                        <p className="text-sm text-muted-foreground mb-4">Cisco Networking Academy & JS Institute · May 2026</p>
                    </div>
                    <div className="pt-4 border-t border-border/50 mt-auto flex items-center justify-between">
                        <a href="https://drive.google.com/file/d/1CBrj-ap6FJ0oijImdeKz1ReuRl_Q6ZjU/view?usp=sharing"
                            target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline">
                            View certificate
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2"
                                viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round"
                                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </section>
    </>
  );
}