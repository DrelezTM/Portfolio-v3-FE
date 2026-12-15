import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { slugify } from '../../lib/api';
import { Field, FormCard, INPUT_CLASS, PageHeader, TableSkeleton, TEXTAREA_CLASS } from './ui';

export default function TaxonomyForm({ label, singular, basePath, loadList, createItem, updateItem }) {
    const { id } = useParams();
    const isEdit = Boolean(id);
    const navigate = useNavigate();
    const location = useLocation();
    const initialItem = location.state?.item || null;

    const [loading, setLoading] = useState(isEdit && !initialItem);
    const [form, setForm] = useState({
        name: initialItem?.name || '',
        slug: initialItem?.slug || '',
        description: initialItem?.description || '',
    });
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [fieldErrors, setFieldErrors] = useState({});

    useEffect(() => {
        if (!isEdit || initialItem) return;
        let active = true;
        loadList()
            .then((list) => {
                if (!active) return;
                const found = list.find((x) => String(x.id) === String(id));
                if (!found) setError(`${singular} not found.`);
                else {
                    setForm({
                        name: found.name || '',
                        slug: found.slug || '',
                        description: found.description || '',
                    });
                }
            })
            .catch((err) => {
                if (active) setError(err.message || `Failed to load ${singular.toLowerCase()}.`);
            })
            .finally(() => {
                if (active) setLoading(false);
            });
        return () => {
            active = false;
        };
    }, [id, isEdit, initialItem, loadList, singular]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setError('');
        setFieldErrors({});
        try {
            if (isEdit) await updateItem(id, form);
            else await createItem(form);
            navigate(basePath);
        } catch (err) {
            setError(err.message || `Failed to save ${singular.toLowerCase()}.`);
            if (err.errors) setFieldErrors(err.errors);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div>
            <PageHeader
                badge={`${label} — ${isEdit ? 'Edit' : 'Create'}`}
                title={isEdit ? `Edit ${singular}` : `Create ${singular}`}
            >
                <Link
                    to={basePath}
                    className="inline-flex items-center gap-1.5 h-9 px-4 rounded-md border border-input bg-background text-xs font-medium hover:bg-accent transition-colors"
                >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Back
                </Link>
            </PageHeader>

            {loading ? (
                <TableSkeleton rows={2} />
            ) : (
                <FormCard title={`${label.toLowerCase()}/${isEdit ? 'edit' : 'create'}`}>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        {error && (
                            <div className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-xs font-mono text-destructive dark:text-red-400">
                                {error}
                            </div>
                        )}
                        <Field label="Name" error={fieldErrors.name}>
                            <input
                                type="text"
                                required
                                value={form.name}
                                onChange={(e) => {
                                    const name = e.target.value;
                                    setForm((prev) => ({
                                        ...prev,
                                        name,
                                        ...(!isEdit ? { slug: slugify(name) } : {}),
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
                        <Field label="Description" error={fieldErrors.description}>
                            <textarea
                                value={form.description}
                                onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
                                className={TEXTAREA_CLASS}
                            />
                        </Field>
                        <div className="flex items-center justify-end gap-2 pt-4 border-t border-border/80">
                            <Link
                                to={basePath}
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
                                {isEdit ? 'Save Changes' : `Create ${singular}`}
                            </button>
                        </div>
                    </form>
                </FormCard>
            )}
        </div>
    );
}
