import { Briefcase, GraduationCap } from 'lucide-react';

export default function Journey() {
    return (
        <>
            <section id="journey" className="relative py-24 border-t border-border bg-card/20">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="mb-16 text-left">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-card/50 mb-6">
                            <span className="text-xs font-mono text-emerald-500">03 — Journey</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2 typewriter-trigger">My journey</h2>
                        <p className="text-sm text-muted-foreground max-w-2xl">Work experience and education — where I've grown and
                            learned.</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-16">
                        {/* Experience Column */}
                        <div>
                            <h3 className="text-xl font-semibold mb-8 flex items-center gap-2 text-foreground">
                                <Briefcase className="w-5 h-5 text-emerald-500" strokeWidth="2" />
                                Experience
                            </h3>

                            <div className="relative border-l border-border pl-6 ml-3 space-y-12">
                                {/* Item 1 */}
                                <div className="relative">
                                    <div
                                        className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-2 border-emerald-500 bg-background flex items-center justify-center">
                                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                                    </div>
                                    <span className="text-xs text-muted-foreground font-mono">Jul 2024 - Dec 2024</span>
                                    <h4 className="text-lg font-semibold mt-1">Search Engine Optimization Intern</h4>
                                    <p className="text-sm font-medium text-primary">Universitas Telkom · Internship</p>
                                    <p className="text-xs text-muted-foreground/80 mt-0.5">Bandung, West Java, Indonesia · On-site
                                    </p>
                                    <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
                                        Melakukan optimasi SEO untuk meningkatkan visibilitas dan performa situs web Telkom
                                        University. Berkontribusi dalam pengembangan strategi branding digital guna memperkuat
                                        kehadiran kampus secara online melalui analisis data dan penerapan teknik SEO yang
                                        efektif.
                                    </p>
                                    <div className="flex flex-wrap gap-1.5 mt-4">
                                        <span
                                            className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-500">SEO
                                            Copywriting</span>
                                        <span
                                            className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-500">On-Page
                                            Optimization</span>
                                        <span
                                            className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-500">WordPress</span>
                                        <span
                                            className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-500">Organic
                                            Search</span>
                                        <span
                                            className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-500">Web
                                            Content Writing</span>
                                        <span
                                            className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-500">Off-Page
                                            SEO</span>
                                        <span
                                            className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-500">Search
                                            Engine Optimization (SEO)</span>
                                    </div>
                                </div>

                                {/* Item 2 */}
                                <div className="relative">
                                    <div
                                        className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-2 border-emerald-500 bg-background flex items-center justify-center">
                                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                                    </div>
                                    <span className="text-xs text-muted-foreground font-mono">Jan 2020 - Jan 2024</span>
                                    <h4 className="text-lg font-semibold mt-1">UI/UX Designer & Full Stack Developer</h4>
                                    <p className="text-sm font-medium text-primary">CurseByte</p>
                                    <p className="text-xs text-muted-foreground/80 mt-0.5">Bekasi, West Java, Indonesia · Hybrid</p>
                                    <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
                                        Developed, Maintained and Design web applications. Collaborated with cross-functional teams to deliver high-quality software products on schedule.
                                    </p>
                                    <div className="flex flex-wrap gap-1.5 mt-4">
                                        <span
                                            className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-500">EJS</span>
                                        <span
                                            className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-500">ExpressJS</span>
                                        <span
                                            className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-500">MySQL</span>
                                        <span
                                            className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-500">ReactJS</span>
                                        <span
                                            className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-500">Laravel</span>
                                        <span
                                            className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-500">MySQL</span>
                                        <span
                                            className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-500">TailwindCSS</span>
                                        <span
                                            className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-500">Figma</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Education Column */}
                        <div>
                            <h3 className="text-xl font-semibold mb-8 flex items-center gap-2 text-foreground">
                                <GraduationCap className="w-6 h-6 text-emerald-500" strokeWidth="2" />
                                Education
                            </h3>

                            <div className="relative border-l border-border pl-6 ml-3 space-y-12">
                                {/* School 1 */}
                                <div className="relative">
                                    <div
                                        className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-2 border-emerald-500 bg-background flex items-center justify-center">
                                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                                    </div>
                                    <span className="text-xs text-muted-foreground font-mono">Aug 2025 – Aug 2029</span>
                                    <h4 className="text-lg font-semibold mt-1">Politeknik Negeri Jakarta (PNJ)</h4>
                                    <p className="text-sm text-primary">Bachelor of Applied Computers</p>
                                    <p className="text-xs text-muted-foreground mt-1 font-mono text-[11px]">Computers and
                                        Informatics Engineering</p>
                                </div>
                                {/* School 2 */}
                                <div className="relative">
                                    <div
                                        className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-2 border-emerald-500 bg-background flex items-center justify-center">
                                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                                    </div>
                                    <span className="text-xs text-muted-foreground font-mono">Jul 2022 – Jun 2025</span>
                                    <h4 className="text-lg font-semibold mt-1">SMK Telekomunikasi Telesandi</h4>
                                    <p className="text-sm text-primary">Software Engineering</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}