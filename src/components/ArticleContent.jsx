import { useEffect, useRef } from 'react';
import DOMPurify from 'dompurify';

const SANITIZE_CONFIG = {
    ALLOWED_TAGS: [
        'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
        'p', 'br', 'hr',
        'strong', 'b', 'em', 'i', 'u', 's', 'del',
        'ul', 'ol', 'li',
        'blockquote', 'pre', 'code',
        'a', 'img',
        'table', 'thead', 'tbody', 'tr', 'th', 'td',
        'span', 'div',
    ],
    ALLOWED_ATTR: ['href', 'target', 'rel', 'src', 'alt', 'title', 'class', 'width', 'height'],
    ALLOW_DATA_ATTR: false,
};

let lowlightPromise = null;
function getLowlight() {
    if (!lowlightPromise) {
        lowlightPromise = import('lowlight').then(({ common, createLowlight }) =>
            createLowlight(common),
        );
    }
    return lowlightPromise;
}

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function hastToHtml(node) {
    if (!node) return '';
    if (node.type === 'text') return escapeHtml(node.value);
    if (node.type === 'root') return (node.children || []).map(hastToHtml).join('');
    if (node.type === 'element') {
        const cls = Array.isArray(node.properties?.className)
            ? ` class="${node.properties.className.join(' ')}"`
            : '';
        const children = (node.children || []).map(hastToHtml).join('');
        return `<${node.tagName}${cls}>${children}</${node.tagName}>`;
    }
    return '';
}

function highlightCode(lowlight, code, language) {
    try {
        if (language && lowlight.registered(language)) {
            return {
                html: hastToHtml(lowlight.highlight(language, code)),
                lang: language,
            };
        }
        const auto = lowlight.highlightAuto(code);
        return {
            html: hastToHtml(auto),
            lang: language || auto.data?.language || 'code',
        };
    } catch {
        return {
            html: escapeHtml(code),
            lang: language || 'code',
        };
    }
}

export default function ArticleContent({ content = '' }) {
    const containerRef = useRef(null);

    useEffect(() => {
        const root = containerRef.current;
        if (!root) return;

        let cancelled = false;
        root.innerHTML = DOMPurify.sanitize(content || '', SANITIZE_CONFIG);

        const preNodes = Array.from(root.querySelectorAll('pre'));
        if (preNodes.length === 0) return;

        getLowlight().then((lowlight) => {
            if (cancelled) return;

            preNodes.forEach((pre) => {
                const codeEl = pre.querySelector('code') || pre;
                const rawCode = (codeEl.textContent || '').replace(/\n$/, '');
                const langMatch = (codeEl.className || '').match(/language-([a-zA-Z0-9_-]+)/);
                const detectedLang = langMatch ? langMatch[1] : '';

                const { html: highlightedHtml, lang } = highlightCode(lowlight, rawCode, detectedLang);
            const lineCount = Math.max(1, rawCode.split('\n').length);

            const wrapper = document.createElement('div');
            wrapper.className =
                'tiptap-codeblock-wrapper my-6 rounded-lg border border-border dark:border-[#232323] bg-zinc-50 dark:bg-[#0d0d0d] overflow-hidden';

            const header = document.createElement('div');
            header.className =
                'flex items-center justify-between px-3 py-1.5 bg-zinc-100 dark:bg-[#161616] border-b border-border dark:border-[#232323] select-none';
            header.innerHTML = `
                <div class="flex items-center gap-1.5">
                    <div class="w-2.5 h-2.5 rounded-full bg-[#ff5f56]"></div>
                    <div class="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]"></div>
                    <div class="w-2.5 h-2.5 rounded-full bg-[#27c93f]"></div>
                </div>
                <div class="flex items-center gap-2">
                    <span class="text-[11px] font-mono text-zinc-600 dark:text-zinc-400 uppercase">${escapeHtml(lang)}</span>
                    <button type="button" class="copy-code-btn px-2 py-0.5 rounded border border-border dark:border-[#2c2c2c] bg-white dark:bg-[#0d0d0d] text-[11px] font-mono text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white hover:border-emerald-500/60 transition-colors">Copy</button>
                </div>
            `;

            const copyBtn = header.querySelector('.copy-code-btn');
            if (copyBtn) {
                copyBtn.addEventListener('click', async () => {
                    try {
                        await navigator.clipboard.writeText(rawCode);
                        copyBtn.textContent = 'Copied!';
                        setTimeout(() => {
                            copyBtn.textContent = 'Copy';
                        }, 1500);
                    } catch {
                        // Ignore clipboard errors
                    }
                });
            }

            const body = document.createElement('div');
            body.className = 'flex overflow-x-auto';

            const gutter = document.createElement('div');
            gutter.setAttribute('aria-hidden', 'true');
            gutter.className =
                'select-none shrink-0 py-3.5 pl-3.5 pr-3 text-right font-mono text-[13px] leading-6 text-zinc-400 dark:text-zinc-500 border-r border-border dark:border-[#232323] bg-zinc-100/80 dark:bg-[#141414]';
            gutter.innerHTML = Array.from({ length: lineCount }, (_, idx) => `<div>${idx + 1}</div>`).join('');

            const newPre = document.createElement('pre');
            newPre.className =
                'tiptap-codeblock-pre flex-1 m-0 p-3.5 font-mono text-[13px] leading-6 text-zinc-800 dark:text-[#e5e5e5] bg-transparent overflow-x-auto';
            const newCode = document.createElement('code');
            newCode.innerHTML = highlightedHtml;
            newPre.appendChild(newCode);

                body.appendChild(gutter);
                body.appendChild(newPre);
                wrapper.appendChild(header);
                wrapper.appendChild(body);

                pre.replaceWith(wrapper);
            });
        });

        return () => {
            cancelled = true;
        };
    }, [content]);

    return (
        <div
            ref={containerRef}
            className="tiptap-editor article-prose text-sm md:text-base text-foreground pb-14 border-b border-border"
        />
    );
}
