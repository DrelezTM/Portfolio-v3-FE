export default function Footer() {
    return (
        <>
            <footer className="border-t border-border py-8 bg-background">
                <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                        <img width="20px" src="./assets/ziids.webp" alt="Logo" />
                        <span className="font-mono text-sm text-muted-foreground">yazidyusuf.my.id</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                        © 2026 Yazid Yusuf. Built with precision.
                    </p>
                    <div className="flex items-center gap-6">
                        <a href="https://github.com/DrelezTM" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-foreground transition-colors">GitHub</a>
                        <a href="https://www.linkedin.com/in/yazid-yusuf" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-foreground transition-colors">LinkedIn</a>
                        <a href="https://wa.me/+6285161661805" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-foreground transition-colors">WhatsApp</a>
                    </div>
                </div>
            </footer>
        </>
    );
}