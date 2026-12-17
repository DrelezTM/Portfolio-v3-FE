import { useEffect, useRef, useState } from 'react';
import { EditorContent, ReactNodeViewRenderer, useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import CodeBlockLowlight from '@tiptap/extension-code-block-lowlight';
import { common, createLowlight } from 'lowlight';
import Image from '@tiptap/extension-image';
import Link from '@tiptap/extension-link';
import Underline from '@tiptap/extension-underline';
import Placeholder from '@tiptap/extension-placeholder';
import {
    Bold,
    Code,
    CodeSquare,
    Heading2,
    Heading3,
    ImagePlus,
    Italic,
    Link as LinkIcon,
    List,
    ListOrdered,
    Loader2,
    Minus,
    Quote,
    Redo,
    Strikethrough,
    Underline as UnderlineIcon,
    Undo,
    Unlink,
} from 'lucide-react';
import { api, getMediaUrl } from '../../lib/api';
import CodeBlockView from './CodeBlockView';

const lowlight = createLowlight(common);

const CodeBlockWithLineNumbers = CodeBlockLowlight.extend({
    addNodeView() {
        return ReactNodeViewRenderer(CodeBlockView);
    },
}).configure({
    lowlight,
});

function ToolbarButton({ active, disabled, onClick, title, children }) {
    return (
        <button
            type="button"
            title={title}
            aria-label={title}
            disabled={disabled}
            onClick={onClick}
            className={`inline-flex items-center justify-center w-8 h-8 rounded-md text-xs transition-colors disabled:opacity-40 ${
                active
                    ? 'bg-emerald-500/15 text-emerald-500 border border-emerald-500/30'
                    : 'text-muted-foreground hover:text-foreground hover:bg-accent'
            }`}
        >
            {children}
        </button>
    );
}

export default function RichTextEditor({ value = '', onChange, placeholder = 'Write your article content...' }) {
    const fileInputRef = useRef(null);
    const [uploading, setUploading] = useState(false);
    const [uploadError, setUploadError] = useState('');

    const editor = useEditor({
        extensions: [
            StarterKit.configure({
                heading: { levels: [2, 3, 4] },
                codeBlock: false,
            }),
            CodeBlockWithLineNumbers,
            Underline,
            Image.configure({
                HTMLAttributes: {
                    class: 'rounded-lg max-w-full h-auto my-4 border border-border/60',
                },
            }),
            Link.configure({
                openOnClick: false,
                autolink: true,
                HTMLAttributes: {
                    class: 'text-emerald-500 underline hover:opacity-80',
                },
            }),
            Placeholder.configure({
                placeholder,
            }),
        ],
        content: value,
        editorProps: {
            attributes: {
                class: 'tiptap-editor focus:outline-none min-h-[260px] p-4 text-sm leading-relaxed text-foreground',
            },
        },
        onUpdate: ({ editor: ed }) => {
            const html = ed.isEmpty ? '' : ed.getHTML();
            onChange?.(html);
        },
    });

    // Keep editor synced when async edit data loads
    useEffect(() => {
        if (!editor) return;
        const current = editor.isEmpty ? '' : editor.getHTML();
        if (value !== current) {
            editor.commands.setContent(value || '', false);
        }
    }, [editor, value]);

    if (!editor) {
        return (
            <div className="rounded-md border border-input bg-background min-h-[300px] animate-pulse" />
        );
    }

    const setLink = () => {
        const previousUrl = editor.getAttributes('link').href || '';
        const url = window.prompt('Enter URL', previousUrl);
        if (url === null) return;
        if (url === '') {
            editor.chain().focus().extendMarkRange('link').unsetLink().run();
            return;
        }
        editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
    };

    const toggleCodeBlock = () => {
        if (editor.isActive('codeBlock')) {
            editor.chain().focus().toggleCodeBlock().run();
            return;
        }

        const { from, to, empty } = editor.state.selection;
        if (!empty) {
            const text = editor.state.doc.textBetween(from, to, '\n');
            if (text.includes('\n')) {
                editor
                    .chain()
                    .focus()
                    .deleteRange({ from, to })
                    .insertContent({
                        type: 'codeBlock',
                        content: [{ type: 'text', text }],
                    })
                    .run();
                return;
            }
        }

        editor.chain().focus().toggleCodeBlock().run();
    };

    const handleImageUpload = async (e) => {
        const file = e.target.files?.[0];
        e.target.value = '';
        if (!file) return;

        setUploading(true);
        setUploadError('');
        try {
            const fd = new FormData();
            fd.append('image', file);
            const res = await api.uploadPostImage(fd);
            const imageUrl = getMediaUrl(res?.path || res?.url);
            if (imageUrl) {
                editor.chain().focus().setImage({ src: imageUrl, alt: file.name }).run();
            }
        } catch (err) {
            setUploadError(err.message || 'Failed to upload image.');
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="rounded-md border border-input bg-background overflow-hidden focus-within:ring-2 focus-within:ring-ring transition-shadow">
            <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={handleImageUpload}
                className="hidden"
            />
            {/* Toolbar */}
            <div className="flex flex-wrap items-center gap-1 p-2 border-b border-border/80 bg-zinc-100/80 dark:bg-muted/30">
                <ToolbarButton
                    title="Heading 2"
                    active={editor.isActive('heading', { level: 2 })}
                    onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
                >
                    <Heading2 className="w-4 h-4" />
                </ToolbarButton>
                <ToolbarButton
                    title="Heading 3"
                    active={editor.isActive('heading', { level: 3 })}
                    onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
                >
                    <Heading3 className="w-4 h-4" />
                </ToolbarButton>

                <div className="w-px h-5 bg-border mx-1" />

                <ToolbarButton
                    title="Bold"
                    active={editor.isActive('bold')}
                    onClick={() => editor.chain().focus().toggleBold().run()}
                >
                    <Bold className="w-4 h-4" />
                </ToolbarButton>
                <ToolbarButton
                    title="Italic"
                    active={editor.isActive('italic')}
                    onClick={() => editor.chain().focus().toggleItalic().run()}
                >
                    <Italic className="w-4 h-4" />
                </ToolbarButton>
                <ToolbarButton
                    title="Underline"
                    active={editor.isActive('underline')}
                    onClick={() => editor.chain().focus().toggleUnderline().run()}
                >
                    <UnderlineIcon className="w-4 h-4" />
                </ToolbarButton>
                <ToolbarButton
                    title="Strikethrough"
                    active={editor.isActive('strike')}
                    onClick={() => editor.chain().focus().toggleStrike().run()}
                >
                    <Strikethrough className="w-4 h-4" />
                </ToolbarButton>
                <ToolbarButton
                    title="Inline Code"
                    active={editor.isActive('code')}
                    onClick={() => editor.chain().focus().toggleCode().run()}
                >
                    <Code className="w-4 h-4" />
                </ToolbarButton>

                <div className="w-px h-5 bg-border mx-1" />

                <ToolbarButton
                    title="Bullet List"
                    active={editor.isActive('bulletList')}
                    onClick={() => editor.chain().focus().toggleBulletList().run()}
                >
                    <List className="w-4 h-4" />
                </ToolbarButton>
                <ToolbarButton
                    title="Ordered List"
                    active={editor.isActive('orderedList')}
                    onClick={() => editor.chain().focus().toggleOrderedList().run()}
                >
                    <ListOrdered className="w-4 h-4" />
                </ToolbarButton>
                <ToolbarButton
                    title="Blockquote"
                    active={editor.isActive('blockquote')}
                    onClick={() => editor.chain().focus().toggleBlockquote().run()}
                >
                    <Quote className="w-4 h-4" />
                </ToolbarButton>
                <ToolbarButton
                    title="Code Block"
                    active={editor.isActive('codeBlock')}
                    onClick={toggleCodeBlock}
                >
                    <CodeSquare className="w-4 h-4" />
                </ToolbarButton>
                <ToolbarButton
                    title="Horizontal Rule"
                    onClick={() => editor.chain().focus().setHorizontalRule().run()}
                >
                    <Minus className="w-4 h-4" />
                </ToolbarButton>

                <div className="w-px h-5 bg-border mx-1" />

                <ToolbarButton
                    title="Add / Edit Link"
                    active={editor.isActive('link')}
                    onClick={setLink}
                >
                    <LinkIcon className="w-4 h-4" />
                </ToolbarButton>
                <ToolbarButton
                    title="Remove Link"
                    disabled={!editor.isActive('link')}
                    onClick={() => editor.chain().focus().unsetLink().run()}
                >
                    <Unlink className="w-4 h-4" />
                </ToolbarButton>
                <ToolbarButton
                    title="Upload Image"
                    disabled={uploading}
                    onClick={() => fileInputRef.current?.click()}
                >
                    {uploading ? (
                        <Loader2 className="w-4 h-4 animate-spin text-emerald-500" />
                    ) : (
                        <ImagePlus className="w-4 h-4" />
                    )}
                </ToolbarButton>

                <div className="w-px h-5 bg-border mx-1" />

                <ToolbarButton
                    title="Undo"
                    disabled={!editor.can().undo()}
                    onClick={() => editor.chain().focus().undo().run()}
                >
                    <Undo className="w-4 h-4" />
                </ToolbarButton>
                <ToolbarButton
                    title="Redo"
                    disabled={!editor.can().redo()}
                    onClick={() => editor.chain().focus().redo().run()}
                >
                    <Redo className="w-4 h-4" />
                </ToolbarButton>
            </div>

            {/* Upload Error Notice */}
            {uploadError && (
                <div className="px-4 py-2 border-b border-destructive/30 bg-destructive/10 text-xs font-mono text-destructive dark:text-red-400">
                    {uploadError}
                </div>
            )}

            {/* Editor Surface */}
            <EditorContent editor={editor} />
        </div>
    );
}
