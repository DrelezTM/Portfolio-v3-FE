import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Loader2, MessageSquare, Send, User } from 'lucide-react';
import PublicLayout from '../components/PublicLayout';
import ArticleContent from '../components/ArticleContent';
import { api, formatDate, getMediaUrl } from '../lib/api';

export default function ArticleDetailPage() {
    const { slug } = useParams();
    const [article, setArticle] = useState(null);
    const [latestArticles, setLatestArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Comment form state
    const [commentForm, setCommentForm] = useState({ name: '', email: '', message: '' });
    const [submitting, setSubmitting] = useState(false);
    const [commentNotice, setCommentNotice] = useState('');
    const [commentError, setCommentError] = useState('');

    useEffect(() => {
        let active = true;
        setLoading(true);
        setError('');
        api.getArticleBySlug(slug)
            .then((res) => {
                if (!active) return;
                setArticle(res?.article || null);
                setLatestArticles(res?.latest_articles || []);
            })
            .catch((err) => {
                if (!active) return;
                setError(err.message || 'Article not found.');
            })
            .finally(() => {
                if (active) setLoading(false);
            });

        return () => {
            active = false;
        };
    }, [slug]);

    const handleCommentSubmit = async (e) => {
        e.preventDefault();
        if (!article) return;
        setSubmitting(true);
        setCommentNotice('');
        setCommentError('');
        try {
            await api.createComment({
                ...commentForm,
                article_id: article.id,
            });
            setCommentForm({ name: '', email: '', message: '' });
            setCommentNotice('Comment submitted and awaiting moderation approval.');
        } catch (err) {
            setCommentError(err.message || 'Failed to submit comment.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <PublicLayout noPadding>
            <div className="max-w-6xl mx-auto min-h-[calc(100vh-4rem)] border-x border-border bg-background">
                {loading && (
                    <div className="px-6 sm:px-10 md:px-14 py-12 sm:py-14 space-y-6 animate-pulse" aria-busy="true">
                        <div className="h-6 w-28 rounded bg-muted-foreground/15" />
                        <div className="h-10 w-3/4 rounded bg-muted-foreground/20" />
                        <div className="h-80 w-full bg-muted-foreground/15" />
                        <div className="space-y-3">
                            <div className="h-4 w-full rounded bg-muted-foreground/15" />
                            <div className="h-4 w-5/6 rounded bg-muted-foreground/15" />
                            <div className="h-4 w-4/5 rounded bg-muted-foreground/15" />
                        </div>
                    </div>
                )}

                {!loading && error && (
                    <div className="px-6 sm:px-10 md:px-14 py-20 text-center text-sm text-muted-foreground">
                        {error}
                    </div>
                )}

                {!loading && !error && article && (
                    <article>
                        {/* Full-bleed h-screen Hero Banner (no rounded, edge-to-edge) */}
                        <header className="relative h-screen w-full overflow-hidden border-b border-border flex items-end">
                            <img
                                src={getMediaUrl(article.thumbnail) || '/assets/dummy/thumbnail.webp'}
                                alt={article.title}
                                fetchPriority="high"
                                loading="eager"
                                decoding="sync"
                                onError={(e) => {
                                    e.currentTarget.onerror = null;
                                    e.currentTarget.src = '/assets/dummy/thumbnail.webp';
                                }}
                                className="absolute inset-0 w-full h-full object-cover"
                            />
                            <div
                                aria-hidden="true"
                                className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/35 backdrop-blur-[1px]"
                            />

                            <div className="relative z-10 w-full px-6 sm:px-10 md:px-14 pb-12 sm:pb-14 pt-24">
                                {article.category && (
                                    <Link
                                        to={`/categories/${article.category.slug}`}
                                        className="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-mono bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/25 transition-colors mb-4"
                                    >
                                        {article.category.name}
                                    </Link>
                                )}

                                <h1 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight text-foreground mb-4">
                                    {article.title}
                                </h1>

                                {article.description && (
                                    <p className="text-base md:text-lg text-muted-foreground mb-6 leading-relaxed max-w-3xl">
                                        {article.description}
                                    </p>
                                )}

                                <div className="pt-5 border-t border-border/80">
                                    <div className="flex flex-wrap items-start gap-x-8 gap-y-3">
                                        <div>
                                            <p className="text-xs font-mono font-bold text-foreground mb-0.5">Author</p>
                                            <p className="text-sm font-normal text-muted-foreground">
                                                {article.user?.fullname || article.user?.username || 'Unknown'}
                                            </p>
                                        </div>
                                        {article.created_at && (
                                            <div>
                                                <p className="text-xs font-mono font-bold text-foreground mb-0.5">Published</p>
                                                <p className="text-sm font-normal text-muted-foreground">
                                                    {formatDate(article.created_at)}
                                                </p>
                                            </div>
                                        )}
                                        {typeof article.total_visitor === 'number' && (
                                            <div>
                                                <p className="text-xs font-mono font-bold text-foreground mb-0.5">Visitor</p>
                                                <p className="text-sm font-normal text-muted-foreground">
                                                    {article.total_visitor} views
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </header>

                        <div className="px-6 sm:px-10 md:px-14 py-12 sm:py-14">
                            <ArticleContent content={article.content || ''} />

                            {/* Comments Section */}
                            <section className="py-12 border-b border-border">
                                <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                                    <MessageSquare className="w-5 h-5 text-emerald-500" />
                                    Comments ({article.comments?.length || 0})
                                </h2>

                                {(article.comments || []).length > 0 && (
                                    <div className="divide-y divide-border mb-8">
                                        {article.comments.map((c) => (
                                            <div key={c.id} className="py-4">
                                                <div className="flex items-center justify-between gap-2 mb-1.5">
                                                    <span className="font-semibold text-sm">{c.name}</span>
                                                    <span className="text-[11px] font-mono text-muted-foreground">
                                                        {formatDate(c.created_at)}
                                                    </span>
                                                </div>
                                                <p className="text-sm text-muted-foreground">{c.message}</p>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                <form onSubmit={handleCommentSubmit} className="space-y-4 w-full">
                                    <h3 className="font-mono text-xs uppercase tracking-wider text-emerald-500">
                                        Leave a comment
                                    </h3>
                                    {commentNotice && (
                                        <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs font-mono text-emerald-500">
                                            {commentNotice}
                                        </div>
                                    )}
                                    {commentError && (
                                        <div className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-xs font-mono text-destructive dark:text-red-400">
                                            {commentError}
                                        </div>
                                    )}
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <input
                                            type="text"
                                            required
                                            placeholder="Your name"
                                            value={commentForm.name}
                                            onChange={(e) => setCommentForm((p) => ({ ...p, name: e.target.value }))}
                                            className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                                        />
                                        <input
                                            type="email"
                                            required
                                            placeholder="Your email"
                                            value={commentForm.email}
                                            onChange={(e) => setCommentForm((p) => ({ ...p, email: e.target.value }))}
                                            className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                                        />
                                    </div>
                                    <textarea
                                        required
                                        rows={3}
                                        placeholder="Write your comment..."
                                        value={commentForm.message}
                                        onChange={(e) => setCommentForm((p) => ({ ...p, message: e.target.value }))}
                                        className="w-full p-3 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                                    />
                                    <button
                                        type="submit"
                                        disabled={submitting}
                                        className="inline-flex items-center gap-2 h-10 px-5 rounded-md bg-primary text-primary-foreground text-xs font-medium hover:bg-primary/90 disabled:opacity-50 transition-colors"
                                    >
                                        {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
                                        Post Comment
                                    </button>
                                </form>
                            </section>

                            {/* Latest Articles */}
                            {latestArticles.length > 0 && (
                                <section className="pt-10">
                                    <h2 className="text-lg font-semibold mb-6">Latest Articles</h2>
                                    <div className="grid md:grid-cols-3 gap-6">
                                        {latestArticles.map((item) => {
                                            const itemThumb = getMediaUrl(item.thumbnail) || '/assets/dummy/thumbnail.webp';
                                            const itemAuthor = item.user?.fullname || item.user?.username || 'Unknown';

                                            return (
                                                <div
                                                    key={item.id}
                                                    className="group card-hover glow rounded-xl border border-border bg-card overflow-hidden flex flex-col h-full w-full"
                                                >
                                                    <div className="aspect-video relative overflow-hidden bg-muted/30">
                                                        <img
                                                            src={itemThumb}
                                                            alt={item.title}
                                                            onError={(e) => {
                                                                e.currentTarget.onerror = null;
                                                                e.currentTarget.src = '/assets/dummy/thumbnail.webp';
                                                            }}
                                                            className="w-full h-full object-cover scale-[1.01] group-hover:scale-105 transition-transform duration-500"
                                                        />
                                                        {item.created_at && (
                                                            <div className="absolute top-3 right-3 bg-background/80 backdrop-blur-md px-2.5 py-1 rounded-md border border-border/80 text-xs font-medium text-foreground">
                                                                {formatDate(item.created_at)}
                                                            </div>
                                                        )}
                                                    </div>
                                                    <div className="p-6 flex flex-col flex-1">
                                                        {item.category && (
                                                            <div className="flex flex-wrap gap-2 mb-3">
                                                                <Link
                                                                    to={`/categories/${item.category.slug}`}
                                                                    className="px-2 py-0.5 rounded text-xs font-mono bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20 transition-colors"
                                                                >
                                                                    {item.category.name}
                                                                </Link>
                                                            </div>
                                                        )}
                                                        <Link
                                                            to={`/articles/${item.slug}`}
                                                            className="flex flex-col flex-1 group/text"
                                                        >
                                                            <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                                                                {item.title}
                                                            </h3>
                                                            {item.description && (
                                                                <p className="text-sm text-muted-foreground mb-4 flex-1 line-clamp-3">
                                                                    {item.description}
                                                                </p>
                                                            )}
                                                        </Link>
                                                        <div className="flex items-center justify-between border-t border-border/80 pt-4 mt-auto">
                                                            <span className="text-xs font-medium text-foreground flex items-center gap-1.5">
                                                                <User className="w-3.5 h-3.5 text-muted-foreground" strokeWidth="2" />
                                                                {itemAuthor}
                                                            </span>
                                                            <Link
                                                                to={`/articles/${item.slug}`}
                                                                className="text-xs font-medium text-primary hover:underline inline-flex items-center gap-1 group-hover:gap-2 transition-all duration-300"
                                                            >
                                                                Read more
                                                                <ArrowRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-0.5" strokeWidth="2" />
                                                            </Link>
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>

                                    <div className="mt-10 flex justify-center">
                                        <Link
                                            to="/articles"
                                            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-border bg-card hover:bg-accent hover:text-primary text-sm font-medium transition-all duration-300 group shadow-sm"
                                        >
                                            <span>View all articles</span>
                                            <ArrowRight
                                                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 text-primary"
                                                strokeWidth="2"
                                            />
                                        </Link>
                                    </div>
                                </section>
                            )}
                        </div>
                    </article>
                )}
            </div>
        </PublicLayout>
    );
}
