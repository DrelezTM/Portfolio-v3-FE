import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { api, fetchApi } from '../../../lib/api';
import { Field, FormCard, INPUT_CLASS, PageHeader, TableSkeleton } from '../../../components/dashboard/ui';
import SearchableSelect from '../../../components/dashboard/SearchableSelect';

export default function CertificateForm() {
    const { id } = useParams();
    const isEdit = Boolean(id);
    const navigate = useNavigate();
    const location = useLocation();
    const initialItem = location.state?.item || null;

    const [loading, setLoading] = useState(isEdit && !initialItem);
    const [form, setForm] = useState({
        title: initialItem?.title || '',
        type: initialItem?.type || 'training',
        issuer: initialItem?.issuer || '',
        date: initialItem?.date ? initialItem.date.slice(0, 10) : '',
        url: initialItem?.url || '',
    });
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [fieldErrors, setFieldErrors] = useState({});

    useEffect(() => {
        if (!isEdit || initialItem) return;
        let active = true;
        fetchApi(`/certificates/${id}`)
            .then((res) => {
                if (!active) return;
                const found = res?.certificate;
                if (found) {
                    setForm({
                        title: found.title || '',
                        type: found.type || 'training',
                        issuer: found.issuer || '',
                        date: found.date ? found.date.slice(0, 10) : '',
                        url: found.url || '',
                    });
                }
            })
            .catch((err) => {
                if (active) setError(err.message || 'Certificate not found.');
            })
            .finally(() => {
                if (active) setLoading(false);
            });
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
            const payload = { ...form, url: form.url || null };
            if (isEdit) await api.updateCertificate(id, payload);
            else await api.createCertificate(payload);
            navigate('/dashboard/certificates');
        } catch (err) {
            setError(err.message || 'Failed to save certificate.');
            if (err.errors) setFieldErrors(err.errors);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div>
            <PageHeader
                badge={`Certificates — ${isEdit ? 'Edit' : 'Create'}`}
                title={isEdit ? 'Edit Certificate' : 'Create Certificate'}
            >
                <Link
                    to="/dashboard/certificates"
                    className="inline-flex items-center gap-1.5 h-9 px-4 rounded-md border border-input bg-background text-xs font-medium hover:bg-accent transition-colors"
                >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Back
                </Link>
            </PageHeader>

            {loading ? (
                <TableSkeleton rows={3} />
            ) : (
                <FormCard title={`certificates/${isEdit ? 'edit' : 'create'}`}>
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
                                onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
                                className={INPUT_CLASS}
                            />
                        </Field>
                        <div className="grid sm:grid-cols-2 gap-4">
                            <Field label="Type" error={fieldErrors.type}>
                                <SearchableSelect
                                    options={[
                                        { value: 'training', label: 'Training' },
                                        { value: 'competition', label: 'Competition' },
                                    ]}
                                    value={form.type}
                                    onChange={(val) => setForm((prev) => ({ ...prev, type: val }))}
                                    placeholder="Select type..."
                                    searchPlaceholder="Search type..."
                                    emptyText="No type found."
                                />
                            </Field>
                            <Field label="Date" error={fieldErrors.date}>
                                <input
                                    type="date"
                                    required
                                    value={form.date}
                                    onChange={(e) => setForm((prev) => ({ ...prev, date: e.target.value }))}
                                    className={INPUT_CLASS}
                                />
                            </Field>
                        </div>
                        <Field label="Issuer" error={fieldErrors.issuer}>
                            <input
                                type="text"
                                required
                                value={form.issuer}
                                onChange={(e) => setForm((prev) => ({ ...prev, issuer: e.target.value }))}
                                className={INPUT_CLASS}
                            />
                        </Field>
                        <Field label="Certificate URL" error={fieldErrors.url}>
                            <input
                                type="url"
                                placeholder="https://..."
                                value={form.url}
                                onChange={(e) => setForm((prev) => ({ ...prev, url: e.target.value }))}
                                className={INPUT_CLASS}
                            />
                        </Field>
                        <div className="flex items-center justify-end gap-2 pt-4 border-t border-border/80">
                            <Link
                                to="/dashboard/certificates"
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
                                {isEdit ? 'Save Changes' : 'Create Certificate'}
                            </button>
                        </div>
                    </form>
                </FormCard>
            )}
        </div>
    );
}
