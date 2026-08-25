export default function Skills() {
  return (
    <>
<section id="skills" className="relative py-24 border-t border-b border-border bg-card/20">
        <div className="max-w-6xl mx-auto px-6">
            <div className="mb-16 text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-card/50 mb-6">
                    <span className="text-xs font-mono text-emerald-500">01 — Skills</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2 typewriter-trigger">Technologies I use
                </h2>
                <p className="text-sm text-muted-foreground max-w-2xl">Tools and technologies for building performant,
                    maintainable web applications.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Programming Languages */}
                <div className="p-6 rounded-xl border border-border bg-card/50 card-hover">
                    <h3 className="font-mono text-sm font-semibold mb-6 text-primary flex items-center gap-2">
                        <span className="text-emerald-500">&gt;</span> Programming Languages
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div
                            className="flex items-center gap-3 p-2.5 rounded-lg border border-border/80 bg-card/30 hover:bg-card/80 transition-colors">
                            <img width="20px" src="./assets/icons/c.svg" alt="C" />
                            <span className="font-mono text-xs font-medium">C</span>
                        </div>
                        <div
                            className="flex items-center gap-3 p-2.5 rounded-lg border border-border/80 bg-card/30 hover:bg-card/80 transition-colors">
                            <img width="20px" src="./assets/icons/c++.svg" alt="C++" />
                            <span className="font-mono text-xs font-medium">C++</span>
                        </div>
                        <div
                            className="flex items-center gap-3 p-2.5 rounded-lg border border-border/80 bg-card/30 hover:bg-card/80 transition-colors">
                            <img width="20px" src="./assets/icons/js.svg" alt="JS" />
                            <span className="font-mono text-xs font-medium">JavaScript</span>
                        </div>
                        <div
                            className="flex items-center gap-3 p-2.5 rounded-lg border border-border/80 bg-card/30 hover:bg-card/80 transition-colors">
                            <img width="20px" src="./assets/icons/php.svg" alt="PHP" />
                            <span className="font-mono text-xs font-medium">PHP</span>
                        </div>
                        <div
                            className="flex items-center gap-3 p-2.5 rounded-lg border border-border/80 bg-card/30 hover:bg-card/80 transition-colors">
                            <img width="20px" src="./assets/icons/python.svg" alt="Python" />
                            <span className="font-mono text-xs font-medium">Python</span>
                        </div>
                        <div
                            className="flex items-center gap-3 p-2.5 rounded-lg border border-border/80 bg-card/30 hover:bg-card/80 transition-colors">
                            <img width="20px" src="./assets/icons/go.svg" alt="Go" />
                            <span className="font-mono text-xs font-medium">Go</span>
                        </div>
                        <div
                            className="flex items-center gap-3 p-2.5 rounded-lg border border-border/80 bg-card/30 hover:bg-card/80 transition-colors">
                            <img width="20px" src="./assets/icons/java.svg" alt="Java" />
                            <span className="font-mono text-xs font-medium">Java</span>
                        </div>
                    </div>
                </div>

                {/* Backend */}
                <div className="p-6 rounded-xl border border-border bg-card/50 card-hover">
                    <h3 className="font-mono text-sm font-semibold mb-6 text-primary flex items-center gap-2">
                        <span className="text-emerald-500">&gt;</span> Backend
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div
                            className="flex items-center gap-3 p-2.5 rounded-lg border border-border/80 bg-card/30 hover:bg-card/80 transition-colors">
                            <img width="20px" src="./assets/icons/laravel.svg" alt="Laravel PHP" />
                            <span className="font-mono text-xs font-medium">Laravel PHP</span>
                        </div>
                        <div
                            className="flex items-center gap-3 p-2.5 rounded-lg border border-border/80 bg-card/30 hover:bg-card/80 transition-colors">
                            <img width="20px" src="./assets/icons/gin.svg" alt="Gin Go" />
                            <span className="font-mono text-xs font-medium">Gin Go</span>
                        </div>
                        <div
                            className="flex items-center gap-3 p-2.5 rounded-lg border border-border/80 bg-card/30 hover:bg-card/80 transition-colors">
                            <img width="20px" src="./assets/icons/express.svg" alt="Express JS" className="invert dark:invert-0 transition-all" />
                            <span className="font-mono text-xs font-medium">Express JS</span>
                        </div>
                        <div
                            className="flex items-center gap-3 p-2.5 rounded-lg border border-border/80 bg-card/30 hover:bg-card/80 transition-colors">
                            <img width="20px" src="./assets/icons/flask.svg" alt="Flask Python" className="invert dark:invert-0 transition-all" />
                            <span className="font-mono text-xs font-medium">Flask PY</span>
                        </div>
                    </div>
                </div>

                {/* Frontend */}
                <div className="p-6 rounded-xl border border-border bg-card/50 card-hover">
                    <h3 className="font-mono text-sm font-semibold mb-6 text-primary flex items-center gap-2">
                        <span className="text-emerald-500">&gt;</span> Frontend
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div
                            className="flex items-center gap-3 p-2.5 rounded-lg border border-border/80 bg-card/30 hover:bg-card/80 transition-colors">
                            <img width="20px" src="./assets/icons/reactjs.svg" alt="ReactJS" />
                            <span className="font-mono text-xs font-medium">ReactJS</span>
                        </div>
                        <div
                            className="flex items-center gap-3 p-2.5 rounded-lg border border-border/80 bg-card/30 hover:bg-card/80 transition-colors">
                            <img width="20px" src="./assets/icons/tailwindcss.svg" alt="Tailwind CSS" />
                            <span className="font-mono text-xs font-medium">Tailwind CSS</span>
                        </div>
                        <div
                            className="flex items-center gap-3 p-2.5 rounded-lg border border-border/80 bg-card/30 hover:bg-card/80 transition-colors">
                            <img width="20px" src="./assets/icons/inertia.svg" alt="Inertia.js" />
                            <span className="font-mono text-xs font-medium">Inertia.js</span>
                        </div>
                        <div
                            className="flex items-center gap-3 p-2.5 rounded-lg border border-border/80 bg-card/30 hover:bg-card/80 transition-colors">
                            <img width="20px" src="./assets/icons/livewire.svg" alt="Livewire" />
                            <span className="font-mono text-xs font-medium">Livewire</span>
                        </div>
                    </div>
                </div>

                {/* Database */}
                <div className="p-6 rounded-xl border border-border bg-card/50 card-hover">
                    <h3 className="font-mono text-sm font-semibold mb-6 text-primary flex items-center gap-2">
                        <span className="text-emerald-500">&gt;</span> Database
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div
                            className="flex items-center gap-3 p-2.5 rounded-lg border border-border/80 bg-card/30 hover:bg-card/80 transition-colors">
                            <img width="20px" src="./assets/icons/postgresql.svg" alt="PostgreSQL" />
                            <span className="font-mono text-xs font-medium">PostgreSQL</span>
                        </div>
                        <div
                            className="flex items-center gap-3 p-2.5 rounded-lg border border-border/80 bg-card/30 hover:bg-card/80 transition-colors">
                            <img width="20px" src="./assets/icons/mysql.svg" alt="MySQL" />
                            <span className="font-mono text-xs font-medium">MySQL</span>
                        </div>
                        <div
                            className="flex items-center gap-3 p-2.5 rounded-lg border border-border/80 bg-card/30 hover:bg-card/80 transition-colors">
                            <img width="20px" src="./assets/icons/mongodb.svg" alt="MongoDB" />
                            <span className="font-mono text-xs font-medium">MongoDB</span>
                        </div>
                    </div>
                </div>

                {/* DevOps & Tools */}
                <div className="p-6 rounded-xl border border-border bg-card/50 card-hover">
                    <h3 className="font-mono text-sm font-semibold mb-6 text-primary flex items-center gap-2">
                        <span className="text-emerald-500">&gt;</span> DevOps & Tools
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div
                            className="flex items-center gap-3 p-2.5 rounded-lg border border-border/80 bg-card/30 hover:bg-card/80 transition-colors">
                            <img width="20px" src="./assets/icons/git.svg" alt="Git" />
                            <span className="font-mono text-xs font-medium">Git</span>
                        </div>
                        <div
                            className="flex items-center gap-3 p-2.5 rounded-lg border border-border/80 bg-card/30 hover:bg-card/80 transition-colors">
                            <img width="20px" src="./assets/icons/bash.svg" alt="Bash" className="dark:invert transition-all" />
                            <span className="font-mono text-xs font-medium">Bash</span>
                        </div>
                        <div
                            className="flex items-center gap-3 p-2.5 rounded-lg border border-border/80 bg-card/30 hover:bg-card/80 transition-colors">
                            <img width="20px" src="./assets/icons/nginx.svg" alt="Nginx" />
                            <span className="font-mono text-xs font-medium">Nginx</span>
                        </div>
                        <div
                            className="flex items-center gap-3 p-2.5 rounded-lg border border-border/80 bg-card/30 hover:bg-card/80 transition-colors">
                            <img width="20px" src="./assets/icons/docker.svg" alt="Docker" />
                            <span className="font-mono text-xs font-medium">Docker</span>
                        </div>
                    </div>
                </div>

                {/* Others */}
                <div className="p-6 rounded-xl border border-border bg-card/50 card-hover">
                    <h3 className="font-mono text-sm font-semibold mb-6 text-primary flex items-center gap-2">
                        <span className="text-emerald-500">&gt;</span> Others
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div
                            className="flex items-center gap-3 p-2.5 rounded-lg border border-border/80 bg-card/30 hover:bg-card/80 transition-colors">
                            <img width="20px" src="./assets/icons/arduino.svg" alt="Arduino" />
                            <span className="font-mono text-xs font-medium">Arduino</span>
                        </div>
                        <div
                            className="flex items-center gap-3 p-2.5 rounded-lg border border-border/80 bg-card/30 hover:bg-card/80 transition-colors">
                            <img width="20px" src="./assets/icons/esp32.svg" alt="ESP32" />
                            <span className="font-mono text-xs font-medium">ESP32</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    </>
  );
}