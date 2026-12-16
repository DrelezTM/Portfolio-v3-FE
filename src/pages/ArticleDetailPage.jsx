import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Eye, Loader2, MessageSquare, Send, User } from 'lucide-react';
import PublicLayout from '../components/PublicLayout';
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
        <PublicLayout>
            <div className="max-w-4xl mx-auto px-6">
                <Link
                    to="/articles"
                    className="inline-flex items-center gap-2 h-9 px-4 rounded-md border border-input bg-background hover:bg-accent text-xs font-medium transition-colors mb-8"
                >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Back to articles
                </Link>

                {loading && (
                    <div className="space-y-6 animate-pulse" aria-busy="true">
                        <div className="h-6 w-28 rounded bg-muted-foreground/15" />
                        <div className="h-10 w-3/4 rounded bg-muted-foreground/20" />
                        <div className="aspect-video w-full rounded-2xl bg-muted-foreground/15" />
                        <div className="space-y-3">
                            <div className="h-4 w-full rounded bg-muted-foreground/15" />
                            <div className="h-4 w-5/6 rounded bg-muted-foreground/15" />
                            <div className="h-4 w-4/5 rounded bg-muted-foreground/15" />
                        </div>
                    </div>
                )}

                {!loading && error && (
                    <div className="rounded-xl border border-border bg-card/60 p-8 text-center text-sm text-muted-foreground">
                        {error}
                    </div>
                )}

                {!loading && !error && article && (
                    <article>
                        {article.category && (
                            <Link
                                to={`/categories/${article.category.slug}`}
                                className="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-mono bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20 transition-colors mb-4"
                            >
                                {article.category.name}
                            </Link>
                        )}

                        <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">{article.title}</h1>

                        {article.description && (
                            <p className="text-base text-muted-foreground mb-6 leading-relaxed">{article.description}</p>
                        )}

                        <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-muted-foreground mb-8 pb-6 border-b border-border/80">
                            <span className="inline-flex items-center gap-1.5 text-foreground">
                                <User className="w-3.5 h-3.5 text-emerald-500" />
                                {article.user?.fullname || article.user?.username || 'Unknown'}
                            </span>
                            {article.created_at && (
                                <span className="inline-flex items-center gap-1.5">
                                    <Calendar className="w-3.5 h-3.5" />
                                    {formatDate(article.created_at)}
                                </span>
                            )}
                            {typeof article.total_visitor === 'number' && (
                                <span className="inline-flex items-center gap-1.5">
                                    <Eye className="w-3.5 h-3.5" />
                                    {article.total_visitor} views
                                </span>
                            )}
                        </div>

                        <div className="aspect-video rounded-2xl border border-border overflow-hidden bg-muted/30 mb-8">
                            <img
                                src={getMediaUrl(article.thumbnail) || '/assets/dummy/thumbnail.webp'}
                                alt={article.title}
                                onError={(e) => {
                                    e.currentTarget.onerror = null;
                                    e.currentTarget.src = '/assets/dummy/thumbnail.webp';
                                }}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        <div
                            className="tiptap-editor rounded-2xl border border-border bg-card/60 p-6 md:p-8 text-sm md:text-base leading-relaxed text-foreground mb-12"
                            dangerouslySetInnerHTML={{ __html: article.content || '' }}
                        />

                        {/* Comments Section */}
                        <section className="mb-12">
                            <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                                <MessageSquare className="w-5 h-5 text-emerald-500" />
                                Comments ({article.comments?.length || 0})
                            </h2>

                            {(article.comments || []).length > 0 && (
                                <div className="space-y-3 mb-8">
                                    {article.comments.map((c) => (
                                        <div key={c.id} className="rounded-xl border border-border bg-card/60 p-4">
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

                            <form
                                onSubmit={handleCommentSubmit}
                                className="rounded-2xl border border-border bg-card/70 p-6 space-y-4"
                            >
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
                            <section className="pt-8 border-t border-border/80">
                                <h2 className="text-lg font-semibold mb-4">Latest Articles</h2>
                                <div className="grid sm:grid-cols-3 gap-4">
                                    {latestArticles.map((item) => (
                                        <Link
                                            key={item.id}
                                            to={`/articles/${item.slug}`}
                                            className="p-4 rounded-xl border border-border bg-card/60 card-hover glow flex flex-col justify-between"
                                        >
                                            <h3 className="text-sm font-semibold mb-2 line-clamp-2">{item.title}</h3>
                                            <span className="text-[11px] font-mono text-muted-foreground">
                                                {formatDate(item.created_at)}
                                            </span>
                                        </Link>
                                    ))}
                                </div>
                            </section>
                        )}
                    </article>
                )}
            </div>
        </PublicLayout>
    );
}
