import { NodeViewContent, NodeViewWrapper } from '@tiptap/react';

const LANGUAGES = [
    { value: '', label: 'Auto' },
    { value: 'javascript', label: 'JavaScript' },
    { value: 'typescript', label: 'TypeScript' },
    { value: 'php', label: 'PHP' },
    { value: 'python', label: 'Python' },
    { value: 'go', label: 'Go' },
    { value: 'java', label: 'Java' },
    { value: 'c', label: 'C' },
    { value: 'cpp', label: 'C++' },
    { value: 'xml', label: 'HTML' },
    { value: 'css', label: 'CSS' },
    { value: 'json', label: 'JSON' },
    { value: 'sql', label: 'SQL' },
    { value: 'bash', label: 'Bash' },
];

export default function CodeBlockView({ node, updateAttributes }) {
    const lineCount = Math.max(1, node.textContent.split('\n').length);
    const currentLang = node.attrs.language || '';

    return (
        <NodeViewWrapper className="tiptap-codeblock-wrapper my-4 rounded-lg border border-border dark:border-[#232323] bg-zinc-50 dark:bg-[#0d0d0d] overflow-hidden">
            {/* Header Bar */}
            <div
                contentEditable={false}
                className="flex items-center justify-between px-3 py-1.5 bg-zinc-100 dark:bg-[#161616] border-b border-border dark:border-[#232323] select-none"
            >
                <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                </div>
                <select
                    value={currentLang}
                    onChange={(e) => updateAttributes({ language: e.target.value || null })}
                    aria-label="Code language"
                    className="bg-white dark:bg-[#0d0d0d] text-zinc-700 dark:text-zinc-300 border border-border dark:border-[#2c2c2c] rounded px-2 py-0.5 text-[11px] font-mono focus:outline-none focus:border-emerald-500/60"
                >
                    {LANGUAGES.map((lang) => (
                        <option key={lang.value} value={lang.value}>
                            {lang.label}
                        </option>
                    ))}
                </select>
            </div>

            {/* Line Numbers + Highlighted Code */}
            <div className="flex overflow-x-auto">
                <div
                    contentEditable={false}
                    aria-hidden="true"
                    className="select-none shrink-0 py-3.5 pl-3.5 pr-3 text-right font-mono text-[13px] leading-6 text-zinc-400 dark:text-zinc-500 border-r border-border dark:border-[#232323] bg-zinc-100/80 dark:bg-[#141414]"
                >
                    {Array.from({ length: lineCount }, (_, idx) => (
                        <div key={idx}>{idx + 1}</div>
                    ))}
                </div>
                <pre className="tiptap-codeblock-pre flex-1 m-0 p-3.5 font-mono text-[13px] leading-6 text-zinc-800 dark:text-[#e5e5e5] bg-transparent overflow-x-auto">
                    <NodeViewContent as="code" />
                </pre>
            </div>
        </NodeViewWrapper>
    );
}
