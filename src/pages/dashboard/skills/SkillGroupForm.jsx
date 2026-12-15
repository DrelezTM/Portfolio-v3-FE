import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { api, fetchApi } from '../../../lib/api';
import { Field, FormCard, INPUT_CLASS, PageHeader, TableSkeleton } from '../../../components/dashboard/ui';

export default function SkillGroupForm() {
    const { id } = useParams();
    const isEdit = Boolean(id);
    const navigate = useNavigate();
    const location = useLocation();
    const initialItem = location.state?.item || null;

    const [loading, setLoading] = useState(isEdit && !initialItem);
    const [name, setName] = useState(initialItem?.name || '');
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [fieldErrors, setFieldErrors] = useState({});

    useEffect(() => {
        if (!isEdit || initialItem) return;
        let active = true;
        fetchApi(`/skills/groups/${id}`)
            .then((res) => {
                if (!active) return;
                if (res?.skill) setName(res.skill.name || '');
            })
            .catch((err) => {
                if (active) setError(err.message || 'Skill group not found.');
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
            if (isEdit) await api.updateSkillGroup(id, { name });
            else await api.createSkillGroup({ name });
            navigate('/dashboard/skills');
        } catch (err) {
            setError(err.message || 'Failed to save skill group.');
            if (err.errors) setFieldErrors(err.errors);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div>
            <PageHeader
                badge={`Skills — ${isEdit ? 'Edit Group' : 'Create Group'}`}
                title={isEdit ? 'Edit Skill Group' : 'Create Skill Group'}
            >
                <Link
                    to="/dashboard/skills"
                    className="inline-flex items-center gap-1.5 h-9 px-4 rounded-md border border-input bg-background text-xs font-medium hover:bg-accent transition-colors"
                >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Back
                </Link>
            </PageHeader>

            {loading ? (
                <TableSkeleton rows={2} />
            ) : (
                <FormCard title={`skills/groups/${isEdit ? 'edit' : 'create'}`}>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        {error && (
                            <div className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-xs font-mono text-destructive dark:text-red-400">
                                {error}
                            </div>
                        )}
                        <Field label="Group Name" error={fieldErrors.name}>
                            <input
                                type="text"
                                required
                                placeholder="Backend / Frontend / DevOps"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className={INPUT_CLASS}
                            />
                        </Field>
                        <div className="flex items-center justify-end gap-2 pt-4 border-t border-border/80">
                            <Link
                                to="/dashboard/skills"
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
                                {isEdit ? 'Save Changes' : 'Create Group'}
                            </button>
                        </div>
                    </form>
                </FormCard>
            )}
        </div>
    );
}
