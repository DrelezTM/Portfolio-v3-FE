import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { api, getMediaUrl, slugify } from '../../../lib/api';
import { Field, FormCard, INPUT_CLASS, PageHeader, TableSkeleton } from '../../../components/dashboard/ui';
import RichTextEditor from '../../../components/dashboard/RichTextEditor';
import SearchableSelect from '../../../components/dashboard/SearchableSelect';
import FileDropzone from '../../../components/dashboard/FileDropzone';

export default function ArticleForm() {
    const { id } = useParams();
    const isEdit = Boolean(id);
    const navigate = useNavigate();
    const location = useLocation();
    const initialItem = location.state?.item || null;

    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [form, setForm] = useState({
        title: initialItem?.title || '',
        slug: initialItem?.slug || '',
        description: initialItem?.description || '',
        content: initialItem?.content || '',
        category_id: initialItem?.category_id || '',
        status: initialItem?.status || 'published',
    });
    const [thumbnail, setThumbnail] = useState(null);
    const [currentThumbnail, setCurrentThumbnail] = useState(initialItem?.thumbnail || null);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [fieldErrors, setFieldErrors] = useState({});

    useEffect(() => {
        let active = true;
        async function init() {
            setLoading(true);
            try {
                const catsRes = await api.getCategories();
                if (!active) return;
                setCategories(catsRes?.categories?.data || []);

                if (isEdit && !initialItem) {
                    const postsRes = await api.getPosts();
                    if (!active) return;
                    const found = (postsRes?.articles?.data || []).find((p) => String(p.id) === String(id));
                    if (!found) {
                        setError('Article not found.');
                    } else {
                        setForm({
                            title: found.title || '',
                            slug: found.slug || '',
                            description: found.description || '',
                            content: found.content || '',
                            category_id: found.category_id || '',
                            status: found.status || 'published',
                        });
                        setCurrentThumbnail(found.thumbnail || null);
                    }
                }
            } catch (err) {
                if (active) setError(err.message || 'Failed to load data.');
            } finally {
                if (active) setLoading(false);
            }
        }
        init();
        return () => {
            active = false;
        };
    }, [id, isEdit, initialItem]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setError('');
        setFieldErrors({});

        try {
            const fd = new FormData();
            fd.append('title', form.title);
            fd.append('slug', form.slug);
            fd.append('content', form.content);
            if (form.description) fd.append('description', form.description);
            if (form.category_id) fd.append('category_id', form.category_id);
            if (form.status) fd.append('status', form.status);
            if (thumbnail) fd.append('thumbnail', thumbnail);

            if (isEdit) await api.updatePost(id, fd);
            else await api.createPost(fd);

            navigate('/dashboard/articles');
        } catch (err) {
            setError(err.message || 'Failed to save article.');
            if (err.errors) setFieldErrors(err.errors);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div>
            <PageHeader
                badge={`Articles — ${isEdit ? 'Edit' : 'Create'}`}
                title={isEdit ? 'Edit Article' : 'Create Article'}
            >
                <Link
                    to="/dashboard/articles"
                    className="inline-flex items-center gap-1.5 h-9 px-4 rounded-md border border-input bg-background text-xs font-medium hover:bg-accent transition-colors"
                >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Back
                </Link>
            </PageHeader>

            {loading ? (
                <TableSkeleton rows={3} />
            ) : (
                <FormCard title={`articles/${isEdit ? 'edit' : 'create'}`}>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        {error && (
                            <div className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-xs font-mono text-destructive dark:text-red-400">
                                {error}
                            </div>
                        )}
                        <Field label="Title" error={fieldErrors.title}>
                            <input
                                type="text"
                                required
                                value={form.title}
                                onChange={(e) => {
                                    const title = e.target.value;
                                    setForm((prev) => ({
                                        ...prev,
                                        title,
                                        ...(!isEdit ? { slug: slugify(title) } : {}),
                                    }));
                                }}
                                className={INPUT_CLASS}
                            />
                        </Field>
                        <Field label="Slug" error={fieldErrors.slug}>
                            <input
                                type="text"
                                required
                                value={form.slug}
                                onChange={(e) => setForm((prev) => ({ ...prev, slug: e.target.value }))}
                                className={INPUT_CLASS}
                            />
                        </Field>
                        <div className="grid sm:grid-cols-2 gap-4">
                            <Field label="Category" error={fieldErrors.category_id}>
                                <SearchableSelect
                                    options={categories.map((cat) => ({ value: cat.id, label: cat.name }))}
                                    value={form.category_id}
                                    onChange={(val) => setForm((prev) => ({ ...prev, category_id: val }))}
                                    placeholder="Select category..."
                                    searchPlaceholder="Search categories..."
                                    emptyText="No categories found."
                                    allowClear
                                    addTo="/dashboard/categories/create"
                                    addLabel="Add Category"
                                />
                            </Field>
                            <Field label="Status" error={fieldErrors.status}>
                                <SearchableSelect
                                    options={[
                                        { value: 'published', label: 'Published' },
                                        { value: 'draft', label: 'Draft' },
                                    ]}
                                    value={form.status}
                                    onChange={(val) => setForm((prev) => ({ ...prev, status: val }))}
                                    placeholder="Select status..."
                                    searchPlaceholder="Search status..."
                                    emptyText="No status found."
                                />
                            </Field>
                        </div>
                        <Field label="Description" error={fieldErrors.description}>
                            <input
                                type="text"
                                value={form.description}
                                onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
                                className={INPUT_CLASS}
                            />
                        </Field>
                        <Field label="Content (min. 10 chars)" error={fieldErrors.content}>
                            <RichTextEditor
                                value={form.content}
                                onChange={(html) => setForm((prev) => ({ ...prev, content: html }))}
                                placeholder="Write your article content..."
                            />
                        </Field>
                        <Field label="Thumbnail" error={fieldErrors.thumbnail}>
                            <FileDropzone
                                value={thumbnail}
                                onChange={setThumbnail}
                                currentUrl={getMediaUrl(currentThumbnail)}
                                accept="image/jpeg,image/png,image/webp"
                                hint="JPG, JPEG, PNG, WEBP (max 2MB) — click or drag & drop"
                            />
                        </Field>
                        <div className="flex items-center justify-end gap-2 pt-4 border-t border-border/80">
                            <Link
                                to="/dashboard/articles"
                                className="inline-flex items-center h-9 px-4 rounded-md border border-input bg-background text-xs font-medium hover:bg-accent transition-colors"
                            >
                                Cancel
                            </Link>
                            <button
                                type="submit"
                                disabled={submitting}
                                className="inline-flex items-center gap-1.5 h-9 px-5 rounded-md bg-primary text-primary-foreground text-xs font-medium hover:bg-primary/90 disabled:opacity-50 transition-colors"
                            >
                                {submitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                                {isEdit ? 'Save Changes' : 'Create Article'}
                            </button>
                        </div>
                    </form>
                </FormCard>
            )}
        </div>
    );
}
