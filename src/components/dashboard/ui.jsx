export const INPUT_CLASS =
    'w-full h-10 px-3 rounded-md border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-ring transition-shadow';

export const TEXTAREA_CLASS =
    'w-full p-3 rounded-md border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-ring transition-shadow min-h-[120px]';

export function Field({ label, error, hint, children }) {
    return (
        <div className="space-y-1.5">
            <label className="block text-xs font-mono text-muted-foreground uppercase tracking-wider">
                {label}
            </label>
            {children}
            {hint && <p className="text-[11px] font-mono text-muted-foreground/80">{hint}</p>}
            {error && (
                <p className="text-xs font-mono text-red-500">
                    {Array.isArray(error) ? error[0] : error}
                </p>
            )}
        </div>
    );
}

export function TableSkeleton({ rows = 4 }) {
    return (
        <div className="space-y-3 animate-pulse" aria-busy="true">
            {Array.from({ length: rows }).map((_, i) => (
                <div
                    key={i}
                    className="rounded-xl border border-border bg-card/60 p-4 flex items-center justify-between gap-4"
                >
                    <div className="space-y-2 flex-1">
                        <div className="h-4 w-1/3 rounded bg-muted-foreground/20" />
                        <div className="h-3 w-1/2 rounded bg-muted-foreground/15" />
                    </div>
                    <div className="flex gap-2">
                        <div className="h-8 w-8 rounded-md bg-muted-foreground/15" />
                        <div className="h-8 w-8 rounded-md bg-muted-foreground/15" />
                    </div>
                </div>
            ))}
        </div>
    );
}

export function FormCard({ title, children }) {
    return (
        <div className="rounded-2xl border border-border bg-card/80 backdrop-blur-sm overflow-hidden shadow-sm w-full">
            <div className="relative flex items-center justify-center px-4 py-3 border-b border-border bg-zinc-200 dark:bg-muted/40">
                <div className="absolute left-4 flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                    <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                    <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
                </div>
                <span className="font-mono text-xs text-muted-foreground">{title}</span>
            </div>
            <div className="p-6">{children}</div>
        </div>
    );
}

export function PageHeader({ badge, title, children }) {
    return (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-card/50 mb-3">
                    <span className="text-xs font-mono text-emerald-500">{badge}</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">{title}</h1>
            </div>
            {children && <div className="flex items-center gap-2">{children}</div>}
        </div>
    );
}
