import { useEffect, useMemo, useRef, useState } from 'react';
import { UploadCloud, X } from 'lucide-react';

function formatBytes(bytes) {
    if (!bytes) return '';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function FileDropzone({
    value = null,
    onChange,
    accept = 'image/*',
    currentUrl = null,
    hint = 'Drag & drop a file here, or click to browse',
    required = false,
    isIcon = false,
}) {
    const inputRef = useRef(null);
    const [dragging, setDragging] = useState(false);

    const previewUrl = useMemo(() => {
        if (!value) return null;
        return URL.createObjectURL(value);
    }, [value]);

    useEffect(() => {
        return () => {
            if (previewUrl) URL.revokeObjectURL(previewUrl);
        };
    }, [previewUrl]);

    const displayUrl = previewUrl || currentUrl;

    const handleFile = (file) => {
        if (!file) return;
        onChange?.(file);
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (!dragging) setDragging(true);
    };

    const handleDragLeave = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (!e.currentTarget.contains(e.relatedTarget)) {
            setDragging(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragging(false);
        const file = e.dataTransfer?.files?.[0];
        if (file) handleFile(file);
    };

    const handleRemove = (e) => {
        e.stopPropagation();
        if (inputRef.current) inputRef.current.value = '';
        onChange?.(null);
    };

    return (
        <div
            role="button"
            tabIndex={0}
            onClick={() => inputRef.current?.click()}
            onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    inputRef.current?.click();
                }
            }}
            onDragEnter={handleDragOver}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`relative w-full rounded-xl border-2 border-dashed p-6 text-center cursor-pointer transition-all focus:outline-none focus:ring-2 focus:ring-ring ${
                dragging
                    ? 'border-emerald-500 bg-emerald-500/10'
                    : 'border-border bg-background/60 hover:border-emerald-500/60 hover:bg-card/80'
            }`}
        >
            <input
                ref={inputRef}
                type="file"
                accept={accept}
                required={required && !displayUrl}
                onChange={(e) => {
                    handleFile(e.target.files?.[0] || null);
                }}
                className="sr-only"
                tabIndex={-1}
            />

            {displayUrl ? (
                <div className="flex flex-col items-center gap-3">
                    <div
                        className={`relative rounded-lg border border-border bg-muted/30 overflow-hidden flex items-center justify-center ${
                            isIcon ? 'w-20 h-20 p-3' : 'w-full max-w-sm aspect-video'
                        }`}
                    >
                        <img
                            src={displayUrl}
                            alt={value?.name || 'Preview'}
                            className={isIcon ? 'w-full h-full object-contain' : 'w-full h-full object-cover'}
                        />
                    </div>
                    <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground max-w-full">
                        <span className="truncate max-w-[240px]">
                            {value ? `${value.name} (${formatBytes(value.size)})` : 'Current uploaded file'}
                        </span>
                        {value && (
                            <button
                                type="button"
                                onClick={handleRemove}
                                className="inline-flex items-center justify-center w-6 h-6 rounded-md border border-border bg-background text-muted-foreground hover:text-red-500 hover:border-red-500/40 transition-colors shrink-0"
                                aria-label="Remove selected file"
                            >
                                <X className="w-3.5 h-3.5" />
                            </button>
                        )}
                    </div>
                    <p className="text-[11px] font-mono text-emerald-500">
                        {dragging ? 'Drop file to replace' : 'Drag & drop or click to replace'}
                    </p>
                </div>
            ) : (
                <div className="flex flex-col items-center gap-2.5 py-2">
                    <div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center transition-colors ${
                            dragging
                                ? 'bg-emerald-500/20 text-emerald-500'
                                : 'bg-emerald-500/10 text-emerald-500'
                        }`}
                    >
                        <UploadCloud className="w-5 h-5" />
                    </div>
                    <div className="space-y-1">
                        <p className="text-sm font-medium text-foreground">
                            {dragging ? 'Drop your file here' : 'Drag & drop your file here'}
                        </p>
                        <p className="text-xs font-mono text-muted-foreground">{hint}</p>
                    </div>
                </div>
            )}
        </div>
    );
}
