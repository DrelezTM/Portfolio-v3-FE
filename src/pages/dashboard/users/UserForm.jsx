import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { api, fetchApi } from '../../../lib/api';
import { Field, FormCard, INPUT_CLASS, PageHeader, TableSkeleton } from '../../../components/dashboard/ui';
import SearchableSelect from '../../../components/dashboard/SearchableSelect';

export default function UserForm() {
    const { id } = useParams();
    const isEdit = Boolean(id);
    const navigate = useNavigate();
    const location = useLocation();
    const initialItem = location.state?.item || null;

    const [loading, setLoading] = useState(isEdit && !initialItem);
    const [form, setForm] = useState({
        fullname: initialItem?.fullname || '',
        username: initialItem?.username || '',
        email: initialItem?.email || '',
        password: '',
        role: initialItem?.role || 'author',
    });
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [fieldErrors, setFieldErrors] = useState({});

    useEffect(() => {
        if (!isEdit || initialItem) return;
        let active = true;
        fetchApi(`/users/${id}`)
            .then((res) => {
                if (!active) return;
                const found = res?.user;
                if (found) {
                    setForm({
                        fullname: found.fullname || '',
                        username: found.username || '',
                        email: found.email || '',
                        password: '',
                        role: found.role || 'author',
                    });
                }
            })
            .catch((err) => {
                if (active) setError(err.message || 'User not found.');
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
            if (isEdit) {
                await api.updateUser(id, {
                    fullname: form.fullname,
                    email: form.email,
                    role: form.role,
                });
            } else {
                await api.createUser(form);
            }
            navigate('/dashboard/users');
        } catch (err) {
            setError(err.message || 'Failed to save user.');
            if (err.errors) setFieldErrors(err.errors);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div>
            <PageHeader
                badge={`Users — ${isEdit ? 'Edit' : 'Create'}`}
                title={isEdit ? 'Edit User' : 'Create User'}
            >
                <Link
                    to="/dashboard/users"
                    className="inline-flex items-center gap-1.5 h-9 px-4 rounded-md border border-input bg-background text-xs font-medium hover:bg-accent transition-colors"
                >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Back
                </Link>
            </PageHeader>

            {loading ? (
                <TableSkeleton rows={3} />
            ) : (
                <FormCard title={`users/${isEdit ? 'edit' : 'create'}`}>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        {error && (
                            <div className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-xs font-mono text-destructive dark:text-red-400">
                                {error}
                            </div>
                        )}
                        <Field label="Full Name" error={fieldErrors.fullname}>
                            <input
                                type="text"
                                required
                                value={form.fullname}
                                onChange={(e) => setForm((prev) => ({ ...prev, fullname: e.target.value }))}
                                className={INPUT_CLASS}
                            />
                        </Field>
                        {!isEdit && (
                            <Field label="Username" error={fieldErrors.username}>
                                <input
                                    type="text"
                                    required
                                    value={form.username}
                                    onChange={(e) => setForm((prev) => ({ ...prev, username: e.target.value }))}
                                    className={INPUT_CLASS}
                                />
                            </Field>
                        )}
                        <Field label="Email" error={fieldErrors.email}>
                            <input
                                type="email"
                                required
                                value={form.email}
                                onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                                className={INPUT_CLASS}
                            />
                        </Field>
                        {!isEdit && (
                            <Field label="Password (min. 8 chars)" error={fieldErrors.password}>
                                <input
                                    type="password"
                                    required
                                    minLength={8}
                                    value={form.password}
                                    onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
                                    className={INPUT_CLASS}
                                />
                            </Field>
                        )}
                        <Field label="Role" error={fieldErrors.role}>
                            <SearchableSelect
                                options={[
                                    { value: 'author', label: 'Author' },
                                    { value: 'admin', label: 'Admin' },
                                ]}
                                value={form.role}
                                onChange={(val) => setForm((prev) => ({ ...prev, role: val }))}
                                placeholder="Select role..."
                                searchPlaceholder="Search role..."
                                emptyText="No role found."
                            />
                        </Field>
                        <div className="flex items-center justify-end gap-2 pt-4 border-t border-border/80">
                            <Link
                                to="/dashboard/users"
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
                                {isEdit ? 'Save Changes' : 'Create User'}
                            </button>
                        </div>
                    </form>
                </FormCard>
            )}
        </div>
    );
}
