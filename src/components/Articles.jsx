import React from 'react';
import { User, ArrowRight } from 'lucide-react';

export default function Articles() {
    const articles = [
        {
            id: 1,
            title: "Understanding React Server Components",
            description: "A deep dive into how React Server Components are changing the way we build modern web applications and improving performance.",
            thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=800&auto=format&fit=crop",
            categories: ["React", "Web Dev", "Performance"],
            date: "August 12, 2026",
            author: "Yazid Yusuf"
        },
        {
            id: 2,
            title: "Mastering Tailwind CSS for Complex Layouts",
            description: "Learn advanced techniques for building responsive and complex user interfaces using Tailwind CSS utility classes.",
            thumbnail: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop",
            categories: ["CSS", "Tailwind", "Design"],
            date: "July 28, 2026",
            author: "Yazid Yusuf"
        },
        {
            id: 3,
            title: "The Future of AI in Software Engineering",
            description: "Exploring the impact of artificial intelligence and large language models on the daily workflows of software developers.",
            thumbnail: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=800&auto=format&fit=crop",
            categories: ["AI", "Tech Trends", "Engineering"],
            date: "June 15, 2026",
            author: "Yazid Yusuf"
        }
    ];

    return (
        <section id="articles" className="relative py-24 relative py-24 border-t border-b border-border">
            <div className="max-w-6xl mx-auto px-6 ">
                <div className="mb-12 text-left">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-card/50 mb-6">
                        <span className="text-xs font-mono text-emerald-500">06 — Articles</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2 typewriter-trigger">Latest Articles</h2>
                    <p className="text-sm text-muted-foreground max-w-2xl">
                        Thoughts, tutorials, and insights on web development and technology.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {articles.map((article) => (
                        <div key={article.id} className="group card-hover glow rounded-xl border border-border bg-card overflow-hidden flex flex-col h-full w-full">
                            <div className="aspect-video relative overflow-hidden">
                                <img
                                    src={article.thumbnail}
                                    alt={article.title}
                                    className="w-full h-full object-cover scale-[1.01] group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute top-3 right-3 bg-background/80 backdrop-blur-md px-2.5 py-1 rounded-md border border-border/80 text-xs font-medium text-foreground">
                                    {article.date}
                                </div>
                            </div>
                            <div className="p-6 flex flex-col flex-1">
                                <div className="flex flex-wrap gap-2 mb-3">
                                    {article.categories.map((category, idx) => (
                                        <a href={`#category-${category.toLowerCase().replace(/\s+/g, '-')}`} key={idx} className="px-2 py-0.5 rounded text-xs font-mono bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20 transition-colors">
                                            {category}
                                        </a>
                                    ))}
                                </div>
                                <a href={`#article-${article.id}`} className="flex flex-col flex-1 group/text">
                                    <h3 className="text-lg font-semibold mb-2 group-hover:text-primary">{article.title}</h3>
                                    <p className="text-sm text-muted-foreground mb-4 flex-1">
                                        {article.description}
                                    </p>
                                </a>
                                <div className="flex items-center justify-between border-t border-border/80 pt-4 mt-auto">
                                    <span className="text-xs font-medium text-foreground flex items-center gap-1.5">
                                        <User className="w-3.5 h-3.5 text-muted-foreground" strokeWidth="2" />
                                        {article.author}
                                    </span>
                                    <a href={`#article-${article.id}`} className="text-xs font-medium text-primary hover:underline inline-flex items-center gap-1 group-hover:gap-2 transition-all duration-300">
                                        Read more
                                        <ArrowRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-0.5" strokeWidth="2" />
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-12 flex justify-center">
                    <a
                        href="/articles"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-border bg-card hover:bg-accent hover:text-primary text-sm font-medium transition-all duration-300 group shadow-sm"
                    >
                        <span>View all articles</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 text-primary" strokeWidth="2" />
                    </a>
                </div>
            </div>
        </section>
    );
}
