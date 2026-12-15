import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { api, fetchApi } from '../../../lib/api';
import { Field, FormCard, INPUT_CLASS, PageHeader, TableSkeleton, TEXTAREA_CLASS } from '../../../components/dashboard/ui';

export default function ProjectForm() {
    const { id } = useParams();
    const isEdit = Boolean(id);
    const navigate = useNavigate();
    const location = useLocation();
    const initialItem = location.state?.item || null;

    const [technologies, setTechnologies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [form, setForm] = useState({
        name: initialItem?.name || '',
        description: initialItem?.description || '',
        github: initialItem?.github || '',
        github2: initialItem?.github2 || '',
        url: initialItem?.url || '',
        technology_ids: (initialItem?.technologies || []).map((t) => t.id),
    });
    const [thumbnail, setThumbnail] = useState(null);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [fieldErrors, setFieldErrors] = useState({});

    useEffect(() => {
        let active = true;
        async function init() {
            setLoading(true);
            try {
                const techRes = await api.getTechnologies();
                if (!active) return;
                setTechnologies(techRes?.technologies?.data || []);

                if (isEdit && !initialItem) {
                    const res = await fetchApi(`/projects/${id}`);
                    if (!active) return;
                    const found = res?.project;
                    if (found) {
                        setForm({
                            name: found.name || '',
                            description: found.description || '',
                            github: found.github || '',
                            github2: found.github2 || '',
                            url: found.url || '',
                            technology_ids: (found.technologies || []).map((t) => t.id),
                        });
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

    const toggleTech = (techId) => {
        setForm((prev) => {
            const exists = prev.technology_ids.includes(techId);
            return {
                ...prev,
                technology_ids: exists
                    ? prev.technology_ids.filter((x) => x !== techId)
                    : [...prev.technology_ids, techId],
            };
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setError('');
        setFieldErrors({});

        try {
            const fd = new FormData();
            fd.append('name', form.name);
            if (form.description) fd.append('description', form.description);
            if (form.github) fd.append('github', form.github);
            if (form.github2) fd.append('github2', form.github2);
            if (form.url) fd.append('url', form.url);
            form.technology_ids.forEach((techId) => fd.append('technology_ids[]', techId));
            if (thumbnail) fd.append('thumbnail', thumbnail);

            if (isEdit) await api.updateProject(id, fd);
            else await api.createProject(fd);

            navigate('/dashboard/projects');
        } catch (err) {
            setError(err.message || 'Failed to save project.');
            if (err.errors) setFieldErrors(err.errors);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div>
            <PageHeader
                badge={`Projects — ${isEdit ? 'Edit' : 'Create'}`}
                title={isEdit ? 'Edit Project' : 'Create Project'}
            >
                <Link
                    to="/dashboard/projects"
                    className="inline-flex items-center gap-1.5 h-9 px-4 rounded-md border border-input bg-background text-xs font-medium hover:bg-accent transition-colors"
                >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Back
                </Link>
            </PageHeader>

            {loading ? (
                <TableSkeleton rows={3} />
            ) : (
                <FormCard title={`projects/${isEdit ? 'edit' : 'create'}`}>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        {error && (
                            <div className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-xs font-mono text-destructive dark:text-red-400">
                                {error}
                            </div>
                        )}
                        <Field label="Project Name" error={fieldErrors.name}>
                            <input
                                type="text"
                                required
                                value={form.name}
                                onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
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
                        <div className="grid sm:grid-cols-2 gap-4">
                            <Field label="GitHub URL" error={fieldErrors.github}>
                                <input
                                    type="url"
                                    placeholder="https://github.com/..."
                                    value={form.github}
                                    onChange={(e) => setForm((prev) => ({ ...prev, github: e.target.value }))}
                                    className={INPUT_CLASS}
                                />
                            </Field>
                            <Field label="GitHub URL 2 (Optional)" error={fieldErrors.github2}>
                                <input
                                    type="url"
                                    placeholder="https://github.com/..."
                                    value={form.github2}
                                    onChange={(e) => setForm((prev) => ({ ...prev, github2: e.target.value }))}
                                    className={INPUT_CLASS}
                                />
                            </Field>
                        </div>
                        <Field label="Live Demo URL" error={fieldErrors.url}>
                            <input
                                type="url"
                                placeholder="https://..."
                                value={form.url}
                                onChange={(e) => setForm((prev) => ({ ...prev, url: e.target.value }))}
                                className={INPUT_CLASS}
                            />
                        </Field>
                        {technologies.length > 0 && (
                            <Field label="Technologies" error={fieldErrors.technology_ids}>
                                <div className="flex flex-wrap gap-2">
                                    {technologies.map((tech) => {
                                        const selected = form.technology_ids.includes(tech.id);
                                        return (
                                            <button
                                                key={tech.id}
                                                type="button"
                                                onClick={() => toggleTech(tech.id)}
                                                className={`px-2.5 py-1 rounded text-xs font-mono border transition-colors ${
                                                    selected
                                                        ? 'border-emerald-500 bg-emerald-500/15 text-emerald-500'
                                                        : 'border-border bg-background text-muted-foreground hover:text-foreground'
                                                }`}
                                            >
                                                {tech.name}
                                            </button>
                                        );
                                    })}
                                </div>
                            </Field>
                        )}
                        <Field label="Thumbnail" error={fieldErrors.thumbnail}>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => setThumbnail(e.target.files?.[0] || null)}
                                className="text-xs font-mono text-muted-foreground"
                            />
                        </Field>
                        <div className="flex items-center justify-end gap-2 pt-4 border-t border-border/80">
                            <Link
                                to="/dashboard/projects"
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
                                {isEdit ? 'Save Changes' : 'Create Project'}
                            </button>
                        </div>
                    </form>
                </FormCard>
            )}
        </div>
    );
}
