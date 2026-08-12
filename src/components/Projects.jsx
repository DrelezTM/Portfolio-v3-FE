export default function Projects() {
    return (
        <>
            <section id="projects" className="relative py-24 bg-grid">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="mb-12 text-left">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-card/50 mb-6">
                            <span className="text-xs font-mono text-emerald-500">02 — Projects</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2 typewriter-trigger">Selected work</h2>
                        <p className="text-sm text-muted-foreground max-w-2xl">
                            A few recent projects — from full-stack apps to internal systems.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {/* Project Card 1: Al-Quran ID */}
                        <div className="group card-hover glow rounded-xl border border-border bg-card overflow-hidden flex flex-col h-full w-full">
                            <div className="aspect-video relative overflow-hidden">
                                <img
                                    src="./assets/website/alquranid.webp"
                                    alt="Al-Quran ID"
                                    className="w-full h-full object-cover scale-[1.01] group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <div className="p-6 flex flex-col flex-1">
                                <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">Al-Quran ID</h3>
                                <p className="text-sm text-muted-foreground mb-4">
                                    An interactive web application displaying Al-Quran translations and verses with an interactive UI.
                                </p>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    <span className="px-2 py-0.5 rounded text-xs font-mono bg-emerald-500/10 text-emerald-500">ExpressJS</span>
                                    <span className="px-2 py-0.5 rounded text-xs font-mono bg-emerald-500/10 text-emerald-500">EJS</span>
                                    <span className="px-2 py-0.5 rounded text-xs font-mono bg-emerald-500/10 text-emerald-500">CSS</span>
                                </div>
                                <div className="flex items-center justify-between border-t border-border/50 pt-4 mt-auto">
                                    <a
                                        href="https://github.com/DrelezTM/Al-Quran"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                        </svg>
                                        GitHub
                                    </a>
                                    <a
                                        href="https://alquran.yazidyusuf.my.id/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline"
                                    >
                                        Live Demo
                                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                        </svg>
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Project Card 2: MoneySavers */}
                        <div className="group card-hover glow rounded-xl border border-border bg-card overflow-hidden flex flex-col h-full w-full">
                            <div className="aspect-video relative overflow-hidden">
                                <img
                                    src="./assets/website/moneysavers.webp"
                                    alt="MoneySavers"
                                    className="w-full h-full object-cover scale-[1.01] group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <div className="p-6 flex flex-col flex-1">
                                <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">MoneySavers</h3>
                                <p className="text-sm text-muted-foreground mb-4">
                                    A personal financial planner web application designed to help users track expenses, budgets, and savings goals.
                                </p>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    <span className="px-2 py-0.5 rounded text-xs font-mono bg-emerald-500/10 text-emerald-500">Laravel</span>
                                    <span className="px-2 py-0.5 rounded text-xs font-mono bg-emerald-500/10 text-emerald-500">TailwindCSS</span>
                                    <span className="px-2 py-0.5 rounded text-xs font-mono bg-emerald-500/10 text-emerald-500">MySQL</span>
                                </div>
                                <div className="flex items-center justify-between border-t border-border/50 pt-4 mt-auto">
                                    <a
                                        href="https://github.com/DrelezTM/MoneySavers"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                        </svg>
                                        GitHub
                                    </a>
                                    <a
                                        href="http://moneysavers.yazidyusuf.my.id/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline"
                                    >
                                        Live Demo
                                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                        </svg>
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Project Card 3: Absensi Ekskul */}
                        <div className="group card-hover glow rounded-xl border border-border bg-card overflow-hidden flex flex-col h-full w-full">
                            <div className="aspect-video relative overflow-hidden">
                                <img
                                    src="./assets/website/webabensi.webp"
                                    alt="Absensi Ekskul"
                                    className="w-full h-full object-cover scale-[1.01] group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <div className="p-6 flex flex-col flex-1">
                                <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">Absensi Ekskul</h3>
                                <p className="text-sm text-muted-foreground mb-4">
                                    An extracurricular attendance tracking application with roles for administrators and students.
                                </p>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    <span className="px-2 py-0.5 rounded text-xs font-mono bg-emerald-500/10 text-emerald-500">ExpressJS</span>
                                    <span className="px-2 py-0.5 rounded text-xs font-mono bg-emerald-500/10 text-emerald-500">ReactJS</span>
                                    <span className="px-2 py-0.5 rounded text-xs font-mono bg-emerald-500/10 text-emerald-500">TailwindCSS</span>
                                    <span className="px-2 py-0.5 rounded text-xs font-mono bg-emerald-500/10 text-emerald-500">MySQL</span>
                                </div>
                                <div className="flex items-center justify-between border-t border-border/50 pt-4 mt-auto">
                                    <a
                                        href="https://github.com/ziids/Absensi-Ekskul"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                        </svg>
                                        GitHub Repo
                                    </a>
                                    <span className="text-xs text-muted-foreground italic">No Live Demo</span>
                                </div>
                            </div>
                        </div>

                        {/* Project Card 4: TelsTweet */}
                        <div className="group card-hover glow rounded-xl border border-border bg-card overflow-hidden flex flex-col h-full w-full">
                            <div className="aspect-video relative overflow-hidden">
                                <img
                                    src="./assets/website/telstweet.webp"
                                    alt="TelsTweet"
                                    className="w-full h-full object-cover scale-[1.01] group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <div className="p-6 flex flex-col flex-1">
                                <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">TelsTweet</h3>
                                <p className="text-sm text-muted-foreground mb-4">
                                    My social media website, made for the "Syntax" competition at SMK Telekomunikasi Telesandi Bekasi.
                                </p>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    <span className="px-2 py-0.5 rounded text-xs font-mono bg-emerald-500/10 text-emerald-500">EJS</span>
                                    <span className="px-2 py-0.5 rounded text-xs font-mono bg-emerald-500/10 text-emerald-500">TailwindCSS</span>
                                    <span className="px-2 py-0.5 rounded text-xs font-mono bg-emerald-500/10 text-emerald-500">MySQL</span>
                                </div>
                                <div className="flex items-center justify-between border-t border-border/50 pt-4 mt-auto">
                                    <a
                                        href="https://github.com/DrelezTM/TelsTweet"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                        </svg>
                                        GitHub Repo
                                    </a>
                                    <a
                                        href="http://telstweet.yazidyusuf.my.id/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline"
                                    >
                                        Live Demo
                                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                        </svg>
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Project Card 5: Syntax E-Certificate */}
                        <div className="group card-hover glow rounded-xl border border-border bg-card overflow-hidden flex flex-col h-full w-full">
                            <div className="aspect-video relative overflow-hidden">
                                <img
                                    src="./assets/website/syntx_ecertificate.webp"
                                    alt="Syntax E-Certificate"
                                    className="w-full h-full object-cover scale-[1.01] group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <div className="p-6 flex flex-col flex-1">
                                <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                                    Syntax E-Certificate
                                </h3>
                                <p className="text-sm text-muted-foreground mb-4">
                                    E-Certificate Validation Syntax Community at SMK Telekomunikasi Telesandi Bekasi with Laravel v12.
                                </p>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    <span className="px-2 py-0.5 rounded text-xs font-mono bg-emerald-500/10 text-emerald-500">Laravel</span>
                                    <span className="px-2 py-0.5 rounded text-xs font-mono bg-emerald-500/10 text-emerald-500">TailwindCSS</span>
                                    <span className="px-2 py-0.5 rounded text-xs font-mono bg-emerald-500/10 text-emerald-500">MySQL</span>
                                </div>
                                <div className="flex items-center justify-between border-t border-border/50 pt-4 mt-auto">
                                    <a
                                        href="https://github.com/DrelezTM/Syntax-ECertificate"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                        </svg>
                                        GitHub Repo
                                    </a>
                                    <a
                                        href="https://e-certificate.syntx.id/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline"
                                    >
                                        Live Demo
                                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                        </svg>
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Project Card 6: Abuhashda & Co. */}
                        <div className="group card-hover glow rounded-xl border border-border bg-card overflow-hidden flex flex-col h-full w-full">
                            <div className="aspect-video relative overflow-hidden">
                                <img
                                    src="./assets/website/abuhashda.webp"
                                    alt="Abuhashda & Co."
                                    className="w-full h-full object-cover scale-[1.01] group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <div className="p-6 flex flex-col flex-1">
                                <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                                    Abuhashda & Co.
                                </h3>
                                <p className="text-sm text-muted-foreground mb-4">
                                    Company Profile bagian Front-end PT Abuhashda & Co.
                                </p>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    <span className="px-2 py-0.5 rounded text-xs font-mono bg-emerald-500/10 text-emerald-500">HTML</span>
                                    <span className="px-2 py-0.5 rounded text-xs font-mono bg-emerald-500/10 text-emerald-500">CSS</span>
                                </div>
                                <div className="flex items-center justify-between border-t border-border/50 pt-4 mt-auto">
                                    <a
                                        href="https://github.com/DrelezTM/PT-Abuhashda"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                        </svg>
                                        GitHub Repo
                                    </a>
                                    <a
                                        href="https://pt-abuhashda.vercel.app/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline"
                                    >
                                        Live Demo
                                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                        </svg>
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Project Card 7: TemuLokal */}
                        <div className="group card-hover glow rounded-xl border border-border bg-card overflow-hidden flex flex-col h-full w-full">
                            <div className="aspect-video relative overflow-hidden">
                                <img
                                    src="./assets/website/temulokal.webp"
                                    alt="TemuLokal"
                                    className="w-full h-full object-cover scale-[1.01] group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <div className="p-6 flex flex-col flex-1">
                                <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">TemuLokal</h3>
                                <p className="text-sm text-muted-foreground mb-4">
                                    Built a prototype platform to manage and promote local UMKM in Indonesia using ReactJS and TailwindCSS.
                                </p>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    <span className="px-2 py-0.5 rounded text-xs font-mono bg-emerald-500/10 text-emerald-500">ReactJS</span>
                                    <span className="px-2 py-0.5 rounded text-xs font-mono bg-emerald-500/10 text-emerald-500">TailwindCSS</span>
                                </div>
                                <div className="flex items-center justify-between border-t border-border/50 pt-4 mt-auto">
                                    <a
                                        href="https://github.com/TemuLokal/frontend"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                        </svg>
                                        GitHub
                                    </a>
                                    <a
                                        href="https://fazrilsh.com/temulokal/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline"
                                    >
                                        Live Demo
                                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                        </svg>
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Project Card 8: CurseByteMC Server */}
                        <div className="group card-hover glow rounded-xl border border-border bg-card overflow-hidden flex flex-col h-full w-full">
                            <div className="aspect-video relative overflow-hidden">
                                <img
                                    src="./assets/website/cursebytemc.webp"
                                    alt="CurseByteMC Server"
                                    className="w-full h-full object-cover scale-[1.01] group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <div className="p-6 flex flex-col flex-1">
                                <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">CurseByteMC Server</h3>
                                <p className="text-sm text-muted-foreground mb-4">
                                    A profile web application for “CurseByte Minecraft” using ReactJS (Vite).
                                </p>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    <span className="px-2 py-0.5 rounded text-xs font-mono bg-emerald-500/10 text-emerald-500">ReactJS</span>
                                    <span className="px-2 py-0.5 rounded text-xs font-mono bg-emerald-500/10 text-emerald-500">TailwindCSS</span>
                                </div>
                                <div className="flex items-center justify-between border-t border-border/50 pt-4 mt-auto">
                                    <a
                                        href="https://github.com/DrelezTM/CurseByteMC-v1"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                        </svg>
                                        GitHub Repo
                                    </a>
                                    <a
                                        href="https://cursebytemc-v1.vercel.app/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline"
                                    >
                                        Live Demo
                                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                        </svg>
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Project Card 9: CustLy */}
                        <div className="group card-hover glow rounded-xl border border-border bg-card overflow-hidden flex flex-col h-full w-full">
                            <div className="aspect-video relative overflow-hidden">
                                <img
                                    src="./assets/website/custly.webp"
                                    alt="CustLy"
                                    className="w-full h-full object-cover scale-[1.01] group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <div className="p-6 flex flex-col flex-1">
                                <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">CustLy</h3>
                                <p className="text-sm text-muted-foreground mb-4">
                                    A URL Shortener application with analytics dashboard built using Flask and MySQL.
                                </p>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    <span className="px-2 py-0.5 rounded text-xs font-mono bg-emerald-500/10 text-emerald-500">Flask</span>
                                    <span className="px-2 py-0.5 rounded text-xs font-mono bg-emerald-500/10 text-emerald-500">TailwindCSS</span>
                                    <span className="px-2 py-0.5 rounded text-xs font-mono bg-emerald-500/10 text-emerald-500">MySQL</span>
                                </div>
                                <div className="flex items-center justify-between border-t border-border/50 pt-4 mt-auto">
                                    <a
                                        href="https://github.com/DrelezTM/CustLy"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                        </svg>
                                        GitHub Repo
                                    </a>
                                    <span className="text-xs text-muted-foreground italic">No Live Demo</span>
                                </div>
                            </div>
                        </div>

                        {/* Project Card 10: Learnify */}
                        <div className="group card-hover glow rounded-xl border border-border bg-card overflow-hidden flex flex-col h-full w-full">
                            <div className="aspect-video relative overflow-hidden">
                                <img
                                    src="./assets/website/learnify.webp"
                                    alt="Learnify"
                                    className="w-full h-full object-cover scale-[1.01] group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <div className="p-6 flex flex-col flex-1">
                                <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">Learnify</h3>
                                <p className="text-sm text-muted-foreground mb-4">
                                    Website E-Learning yang cocok digunakan untuk Kampus dan Sekolah menggunakan Teknologi ReactJS dan Laravel.
                                </p>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    <span className="px-2 py-0.5 rounded text-xs font-mono bg-emerald-500/10 text-emerald-500">ReactJS</span>
                                    <span className="px-2 py-0.5 rounded text-xs font-mono bg-emerald-500/10 text-emerald-500">Laravel</span>
                                    <span className="px-2 py-0.5 rounded text-xs font-mono bg-emerald-500/10 text-emerald-500">MySQL</span>
                                    <span className="px-2 py-0.5 rounded text-xs font-mono bg-emerald-500/10 text-emerald-500">TailwindCSS</span>
                                </div>
                                <div className="flex items-center justify-between border-t border-border/50 pt-4 mt-auto">
                                    <a
                                        href="https://github.com/Learnify-CSFEST/Learnify"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                        </svg>
                                        GitHub Repo
                                    </a>
                                    <span className="text-xs text-muted-foreground italic">No Live Demo</span>
                                </div>
                            </div>
                        </div>

                        {/* Project Card 11: Codex Blog */}
                        <div className="group card-hover glow rounded-xl border border-border bg-card overflow-hidden flex flex-col h-full w-full">
                            <div className="aspect-video relative overflow-hidden">
                                <img
                                    src="./assets/website/impulslabs_codex.webp"
                                    alt="Codex Blog"
                                    className="w-full h-full object-cover scale-[1.01] group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <div className="p-6 flex flex-col flex-1">
                                <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">Codex Blog</h3>
                                <p className="text-sm text-muted-foreground mb-4">
                                    A high-performance developer blog platform with a Laravel API Backend and a ReactJS Frontend.
                                </p>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    <span className="px-2 py-0.5 rounded text-xs font-mono bg-emerald-500/10 text-emerald-500">ReactJS</span>
                                    <span className="px-2 py-0.5 rounded text-xs font-mono bg-emerald-500/10 text-emerald-500">Laravel</span>
                                    <span className="px-2 py-0.5 rounded text-xs font-mono bg-emerald-500/10 text-emerald-500">MySQL</span>
                                    <span className="px-2 py-0.5 rounded text-xs font-mono bg-emerald-500/10 text-emerald-500">TailwindCSS</span>
                                </div>
                                <div className="flex items-center justify-between border-t border-border/50 pt-4 text-xs mt-auto">
                                    <a
                                        href="https://github.com/ImpulsLabs/Codex-BE"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                        </svg>
                                        GitHub BE
                                    </a>
                                    <a
                                        href="https://github.com/ImpulsLabs/Codex-FE"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                        </svg>
                                        GitHub FE
                                    </a>
                                    <span className="text-xs text-muted-foreground italic">No Live Demo</span>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </>
    );
}