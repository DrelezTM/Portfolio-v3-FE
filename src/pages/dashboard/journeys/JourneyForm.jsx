import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { api, fetchApi } from '../../../lib/api';
import { Field, FormCard, INPUT_CLASS, PageHeader, TableSkeleton, TEXTAREA_CLASS } from '../../../components/dashboard/ui';

export default function JourneyForm() {
    const { id } = useParams();
    const isEdit = Boolean(id);
    const navigate = useNavigate();
    const location = useLocation();
    const initialItem = location.state?.item || null;

    const [tags, setTags] = useState([]);
    const [loading, setLoading] = useState(true);
    const [form, setForm] = useState({
        type: initialItem?.type || 'experience',
        title: initialItem?.title || '',
        organization: initialItem?.organization || '',
        location: initialItem?.location || '',
        employement_type: initialItem?.employement_type || '',
        start_date: initialItem?.start_date ? initialItem.start_date.slice(0, 10) : '',
        end_date: initialItem?.end_date ? initialItem.end_date.slice(0, 10) : '',
        description: initialItem?.description || '',
        tag_ids: (initialItem?.tags || []).map((t) => t.id),
    });
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [fieldErrors, setFieldErrors] = useState({});

    useEffect(() => {
        let active = true;
        async function init() {
            setLoading(true);
            try {
                const tagsRes = await api.getTags();
                if (!active) return;
                setTags(tagsRes?.tags?.data || []);

                if (isEdit && !initialItem) {
                    const res = await fetchApi(`/journeys/${id}`);
                    if (!active) return;
                    const found = res?.journey;
                    if (found) {
                        setForm({
                            type: found.type || 'experience',
                            title: found.title || '',
                            organization: found.organization || '',
                            location: found.location || '',
                            employement_type: found.employement_type || '',
                            start_date: found.start_date ? found.start_date.slice(0, 10) : '',
                            end_date: found.end_date ? found.end_date.slice(0, 10) : '',
                            description: found.description || '',
                            tag_ids: (found.tags || []).map((t) => t.id),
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

    const toggleTag = (tagId) => {
        setForm((prev) => {
            const exists = prev.tag_ids.includes(tagId);
            return {
                ...prev,
                tag_ids: exists ? prev.tag_ids.filter((x) => x !== tagId) : [...prev.tag_ids, tagId],
            };
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setError('');
        setFieldErrors({});

        try {
            const payload = {
                ...form,
                end_date: form.end_date || null,
                employement_type: form.employement_type || null,
                description: form.description || null,
            };
            if (isEdit) await api.updateJourney(id, payload);
            else await api.createJourney(payload);

            navigate('/dashboard/journeys');
        } catch (err) {
            setError(err.message || 'Failed to save journey.');
            if (err.errors) setFieldErrors(err.errors);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div>
            <PageHeader
                badge={`Journeys — ${isEdit ? 'Edit' : 'Create'}`}
                title={isEdit ? 'Edit Journey' : 'Create Journey'}
            >
                <Link
                    to="/dashboard/journeys"
                    className="inline-flex items-center gap-1.5 h-9 px-4 rounded-md border border-input bg-background text-xs font-medium hover:bg-accent transition-colors"
                >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Back
                </Link>
            </PageHeader>

            {loading ? (
                <TableSkeleton rows={3} />
            ) : (
                <FormCard title={`journeys/${isEdit ? 'edit' : 'create'}`}>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        {error && (
                            <div className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-xs font-mono text-destructive dark:text-red-400">
                                {error}
                            </div>
                        )}
                        <div className="grid sm:grid-cols-2 gap-4">
                            <Field label="Type" error={fieldErrors.type}>
                                <select
                                    value={form.type}
                                    onChange={(e) => setForm((prev) => ({ ...prev, type: e.target.value }))}
                                    className={INPUT_CLASS}
                                >
                                    <option value="experience">Experience</option>
                                    <option value="education">Education</option>
                                </select>
                            </Field>
                            <Field label="Employment Type" error={fieldErrors.employement_type}>
                                <input
                                    type="text"
                                    placeholder="Internship / Full-time"
                                    value={form.employement_type}
                                    onChange={(e) =>
                                        setForm((prev) => ({ ...prev, employement_type: e.target.value }))
                                    }
                                    className={INPUT_CLASS}
                                />
                            </Field>
                        </div>
                        <Field label="Title / Role / Degree" error={fieldErrors.title}>
                            <input
                                type="text"
                                required
                                value={form.title}
                                onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
                                className={INPUT_CLASS}
                            />
                        </Field>
                        <div className="grid sm:grid-cols-2 gap-4">
                            <Field label="Organization" error={fieldErrors.organization}>
                                <input
                                    type="text"
                                    required
                                    value={form.organization}
                                    onChange={(e) => setForm((prev) => ({ ...prev, organization: e.target.value }))}
                                    className={INPUT_CLASS}
                                />
                            </Field>
                            <Field label="Location" error={fieldErrors.location}>
                                <input
                                    type="text"
                                    required
                                    value={form.location}
                                    onChange={(e) => setForm((prev) => ({ ...prev, location: e.target.value }))}
                                    className={INPUT_CLASS}
                                />
                            </Field>
                        </div>
                        <div className="grid sm:grid-cols-2 gap-4">
                            <Field label="Start Date" error={fieldErrors.start_date}>
                                <input
                                    type="date"
                                    required
                                    value={form.start_date}
                                    onChange={(e) => setForm((prev) => ({ ...prev, start_date: e.target.value }))}
                                    className={INPUT_CLASS}
                                />
                            </Field>
                            <Field label="End Date (Optional)" error={fieldErrors.end_date}>
                                <input
                                    type="date"
                                    value={form.end_date}
                                    onChange={(e) => setForm((prev) => ({ ...prev, end_date: e.target.value }))}
                                    className={INPUT_CLASS}
                                />
                            </Field>
                        </div>
                        <Field label="Description" error={fieldErrors.description}>
                            <textarea
                                value={form.description}
                                onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
                                className={TEXTAREA_CLASS}
                            />
                        </Field>
                        {tags.length > 0 && (
                            <Field label="Tags" error={fieldErrors.tag_ids}>
                                <div className="flex flex-wrap gap-2">
                                    {tags.map((tag) => {
                                        const selected = form.tag_ids.includes(tag.id);
                                        return (
                                            <button
                                                key={tag.id}
                                                type="button"
                                                onClick={() => toggleTag(tag.id)}
                                                className={`px-2.5 py-1 rounded text-xs font-mono border transition-colors ${
                                                    selected
                                                        ? 'border-emerald-500 bg-emerald-500/15 text-emerald-500'
                                                        : 'border-border bg-background text-muted-foreground hover:text-foreground'
                                                }`}
                                            >
                                                {tag.name}
                                            </button>
                                        );
                                    })}
                                </div>
                            </Field>
                        )}
                        <div className="flex items-center justify-end gap-2 pt-4 border-t border-border/80">
                            <Link
                                to="/dashboard/journeys"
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
                                {isEdit ? 'Save Changes' : 'Create Journey'}
                            </button>
                        </div>
                    </form>
                </FormCard>
            )}
        </div>
    );
}
