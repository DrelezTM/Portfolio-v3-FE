import { useEffect, useRef, useState } from 'react';
import { Terminal, PenTool, Cpu } from 'lucide-react';

export default function Hero() {
    const imgRef = useRef(null);
    const [imageLoaded, setImageLoaded] = useState(false);

    useEffect(() => {
        if (imgRef.current?.complete && imgRef.current?.naturalWidth > 0) {
            setImageLoaded(true);
        }
    }, []);

    return (
        <>
            <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-grid py-20 lg:py-0"
                id="about">
                <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/50 to-background"></div>

                <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                        {/* Text Content */}
                        <div className="order-2 lg:order-1 lg:col-span-7 flex flex-col items-start text-left animate-fade-in">
                            <div
                                className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-card/50 backdrop-blur-sm mb-6">
                                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                                <span className="text-xs font-mono text-muted-foreground">Available for hire</span>
                            </div>

                            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-4">
                                <span className="block text-foreground">Yazid Yusuf</span>
                                <span
                                    className="block text-2xl md:text-3xl lg:text-4xl text-muted-foreground font-mono font-medium mt-2">Fullstack
                                    Web Developer</span>
                            </h1>

                            <p className="text-base md:text-lg text-muted-foreground mb-8 leading-relaxed max-w-xl">
                                A Fullstack Web Developer specializing in Laravel, Express.js, Flask, and React, delivering
                                scalable web applications with modern UI/UX and clean, efficient solutions.
                            </p>

                            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
                                <a href="./curriculum-vitae.pdf"
                                    className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring h-10 px-6 bg-primary text-primary-foreground hover:bg-primary/90 w-full sm:w-auto">
                                    Open CV
                                </a>
                                <a href="#projects"
                                    className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring h-10 px-6 border border-input bg-background hover:bg-accent hover:text-accent-foreground w-full sm:w-auto">
                                    View projects
                                </a>
                            </div>
                        </div>

                        {/* Image Profile / Visual */}
                        <div
                            className="order-1 lg:order-2 lg:col-span-5 flex justify-center lg:justify-end animate-fade-in delay-200">
                            <div className="relative w-72 h-72 md:w-80 md:h-80 lg:w-96 lg:h-96">
                                {/* Tech background elements */}
                                <div
                                    className="absolute inset-0 rounded-2xl border border-border bg-card/50 overflow-hidden shadow-2xl">
                                    {/* Real loading skeleton until profile image finishes loading */}
                                    {!imageLoaded && (
                                        <div
                                            aria-hidden="true"
                                            className="absolute inset-0 animate-pulse bg-muted-foreground/15"
                                        />
                                    )}
                                    {/* Profile picture */}
                                    <img
                                        ref={imgRef}
                                        src="/assets/full.webp"
                                        alt="Yazid Yusuf"
                                        fetchPriority="high"
                                        loading="eager"
                                        decoding="sync"
                                        onLoad={() => setImageLoaded(true)}
                                        onError={() => setImageLoaded(true)}
                                        className={`w-full h-full object-cover hover:grayscale-0 transition-all duration-500 ${
                                            imageLoaded ? 'opacity-100' : 'opacity-0'
                                        }`}
                                    />
                                    <div
                                        className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60">
                                    </div>
                                </div>

                                {/* Tech decoration borders/frames */}
                                <div
                                    className="absolute -top-4 -left-4 w-12 h-12 border-t-2 border-l-2 border-primary/40 rounded-tl-lg pointer-events-none">
                                </div>
                                <div
                                    className="absolute -bottom-4 -right-4 w-12 h-12 border-b-2 border-r-2 border-primary/40 rounded-br-lg pointer-events-none">
                                </div>
                                <div className="absolute -top-2 -right-2 w-4 h-4 bg-primary/20 rounded-full animate-ping pointer-events-none"></div>

                                <div className="absolute bottom-2 left-2 p-6 bg-background hover:bg-accent border border-border rounded-full animate-float-slow">
                                    {/* terminal */}
                                    <Terminal className="text-primary/80 w-7 h-7" strokeWidth="2" />
                                </div>

                                <div className="absolute bottom-32 -left-8 p-6 bg-background hover:bg-accent border border-border  rounded-full animate-float-medium">
                                    {/* pen-tools */}
                                    <PenTool className="text-primary/80 w-7 h-7" strokeWidth="2" />
                                </div>

                                <div className="absolute -bottom-8 left-32 p-6 bg-background hover:bg-accent border border-border  rounded-full animate-float-fast">
                                    {/* cpu */}
                                    <Cpu className="text-primary/80 w-7 h-7" strokeWidth="2" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}