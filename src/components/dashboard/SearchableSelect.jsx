import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ChevronDown, Plus, Search, X } from 'lucide-react';

export default function SearchableSelect({
    options = [],
    value,
    onChange,
    placeholder = 'Select an option...',
    searchPlaceholder = 'Search...',
    emptyText = 'No options found.',
    multiple = false,
    allowClear = false,
    addTo,
    addLabel = 'Add new',
}) {
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState('');
    const containerRef = useRef(null);
    const searchInputRef = useRef(null);

    useEffect(() => {
        if (!open) return;
        const timer = requestAnimationFrame(() => searchInputRef.current?.focus());

        const handleClickOutside = (e) => {
            if (containerRef.current && !containerRef.current.contains(e.target)) {
                setOpen(false);
            }
        };
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') setOpen(false);
        };

        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            cancelAnimationFrame(timer);
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [open]);

    const filteredOptions = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) return options;
        return options.filter((opt) => String(opt.label || '').toLowerCase().includes(q));
    }, [options, query]);

    const isSelected = (optValue) => {
        if (multiple) {
            return Array.isArray(value) && value.some((v) => String(v) === String(optValue));
        }
        return String(value ?? '') === String(optValue);
    };

    const selectedOptions = useMemo(() => {
        if (multiple) {
            const arr = Array.isArray(value) ? value : [];
            return options.filter((opt) => arr.some((v) => String(v) === String(opt.value)));
        }
        return options.filter((opt) => String(opt.value) === String(value ?? ''));
    }, [options, value, multiple]);

    const handleSelect = (optValue) => {
        if (multiple) {
            const arr = Array.isArray(value) ? value : [];
            const exists = arr.some((v) => String(v) === String(optValue));
            const next = exists
                ? arr.filter((v) => String(v) !== String(optValue))
                : [...arr, optValue];
            onChange(next);
        } else {
            onChange(optValue);
            setOpen(false);
            setQuery('');
        }
    };

    const handleRemoveChip = (e, optValue) => {
        e.stopPropagation();
        const arr = Array.isArray(value) ? value : [];
        onChange(arr.filter((v) => String(v) !== String(optValue)));
    };

    const handleClear = (e) => {
        e.stopPropagation();
        onChange(multiple ? [] : '');
    };

    return (
        <div ref={containerRef} className="relative w-full">
            <button
                type="button"
                onClick={() => setOpen((prev) => !prev)}
                className="w-full min-h-[2.5rem] px-3 py-1.5 rounded-md border border-input bg-background text-sm text-foreground flex items-center justify-between gap-2 text-left focus:outline-none focus:ring-2 focus:ring-ring transition-shadow"
            >
                <div className="flex flex-wrap items-center gap-1.5 flex-1 min-w-0">
                    {multiple ? (
                        selectedOptions.length > 0 ? (
                            selectedOptions.map((opt) => (
                                <span
                                    key={opt.value}
                                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-mono bg-emerald-500/15 text-emerald-500 border border-emerald-500/30"
                                >
                                    {opt.label}
                                    <span
                                        role="button"
                                        tabIndex={0}
                                        onClick={(e) => handleRemoveChip(e, opt.value)}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === ' ') {
                                                handleRemoveChip(e, opt.value);
                                            }
                                        }}
                                        className="hover:text-foreground cursor-pointer"
                                        aria-label={`Remove ${opt.label}`}
                                    >
                                        <X className="w-3 h-3" />
                                    </span>
                                </span>
                            ))
                        ) : (
                            <span className="text-muted-foreground/70">{placeholder}</span>
                        )
                    ) : selectedOptions[0] ? (
                        <span className="truncate">{selectedOptions[0].label}</span>
                    ) : (
                        <span className="text-muted-foreground/70">{placeholder}</span>
                    )}
                </div>

                <div className="flex items-center gap-1 shrink-0 text-muted-foreground">
                    {allowClear && selectedOptions.length > 0 && (
                        <span
                            role="button"
                            tabIndex={0}
                            onClick={handleClear}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') handleClear(e);
                            }}
                            className="p-0.5 rounded hover:bg-accent hover:text-foreground cursor-pointer"
                            aria-label="Clear selection"
                        >
                            <X className="w-3.5 h-3.5" />
                        </span>
                    )}
                    <ChevronDown
                        className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`}
                    />
                </div>
            </button>

            {open && (
                <div className="absolute z-50 mt-1.5 w-full rounded-lg border border-border bg-card shadow-xl overflow-hidden animate-fade-in">
                    {/* Search Input */}
                    <div className="flex items-center gap-2 px-3 py-2 border-b border-border/80 bg-zinc-100/60 dark:bg-muted/30">
                        <Search className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                        <input
                            ref={searchInputRef}
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder={searchPlaceholder}
                            className="w-full bg-transparent text-xs text-foreground placeholder:text-muted-foreground/70 focus:outline-none"
                        />
                        {query && (
                            <button
                                type="button"
                                onClick={() => setQuery('')}
                                className="text-muted-foreground hover:text-foreground"
                                aria-label="Clear search"
                            >
                                <X className="w-3 h-3" />
                            </button>
                        )}
                    </div>

                    {/* Options List */}
                    <div className="max-h-52 overflow-y-auto p-1">
                        {filteredOptions.length === 0 ? (
                            <p className="px-3 py-4 text-center text-xs font-mono text-muted-foreground">
                                {emptyText}
                            </p>
                        ) : (
                            filteredOptions.map((opt) => {
                                const selected = isSelected(opt.value);
                                return (
                                    <button
                                        key={opt.value}
                                        type="button"
                                        onClick={() => handleSelect(opt.value)}
                                        className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-md text-xs text-left transition-colors ${
                                            selected
                                                ? 'bg-emerald-500/10 text-emerald-500 font-medium'
                                                : 'text-foreground hover:bg-accent'
                                        }`}
                                    >
                                        <span className="truncate">{opt.label}</span>
                                        {selected && <Check className="w-3.5 h-3.5 shrink-0" />}
                                    </button>
                                );
                            })
                        )}
                    </div>

                    {/* Add New Redirect Button */}
                    {addTo && (
                        <div className="p-1.5 border-t border-border/80 bg-zinc-100/60 dark:bg-muted/30">
                            <Link
                                to={addTo}
                                onClick={() => setOpen(false)}
                                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md text-xs font-mono font-medium text-emerald-500 hover:bg-emerald-500/10 transition-colors"
                            >
                                <Plus className="w-3.5 h-3.5" />
                                {addLabel}
                            </Link>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
