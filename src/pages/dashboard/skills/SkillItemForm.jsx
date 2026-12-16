import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { api, fetchApi, getMediaUrl } from '../../../lib/api';
import { Field, FormCard, INPUT_CLASS, PageHeader, TableSkeleton } from '../../../components/dashboard/ui';
import SearchableSelect from '../../../components/dashboard/SearchableSelect';
import FileDropzone from '../../../components/dashboard/FileDropzone';

export default function SkillItemForm() {
    const { id } = useParams();
    const isEdit = Boolean(id);
    const navigate = useNavigate();
    const location = useLocation();
    const initialItem = location.state?.item || null;

    const [groups, setGroups] = useState([]);
    const [loading, setLoading] = useState(true);
    const [form, setForm] = useState({
        skill_group_id: initialItem?.skill_group_id || '',
        name: initialItem?.name || '',
    });
    const [icon, setIcon] = useState(null);
    const [currentIcon, setCurrentIcon] = useState(initialItem?.icon || null);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [fieldErrors, setFieldErrors] = useState({});

    useEffect(() => {
        let active = true;
        async function init() {
            setLoading(true);
            try {
                const groupsRes = await api.getSkills();
                if (!active) return;
                const list = groupsRes?.skills?.data || [];
                setGroups(list);

                if (isEdit && !initialItem) {
                    const res = await fetchApi(`/skills/items/${id}`);
                    if (!active) return;
                    const found = res?.skill;
                    if (found) {
                        setForm({
                            skill_group_id: found.skill_group_id || '',
                            name: found.name || '',
                        });
                        setCurrentIcon(found.icon || null);
                    }
                } else if (!isEdit && list[0]) {
                    setForm((prev) => ({
                        ...prev,
                        skill_group_id: prev.skill_group_id || list[0].id,
                    }));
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
            fd.append('skill_group_id', form.skill_group_id);
            fd.append('name', form.name);
            if (icon) fd.append('icon', icon);

            if (isEdit) await api.updateSkillItem(id, fd);
            else await api.createSkillItem(fd);
            navigate('/dashboard/skills');
        } catch (err) {
            setError(err.message || 'Failed to save skill item.');
            if (err.errors) setFieldErrors(err.errors);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div>
            <PageHeader
                badge={`Skills — ${isEdit ? 'Edit Item' : 'Create Item'}`}
                title={isEdit ? 'Edit Skill Item' : 'Create Skill Item'}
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
                <FormCard title={`skills/items/${isEdit ? 'edit' : 'create'}`}>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        {error && (
                            <div className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-xs font-mono text-destructive dark:text-red-400">
                                {error}
                            </div>
                        )}
                        <Field label="Skill Group" error={fieldErrors.skill_group_id}>
                            <SearchableSelect
                                options={groups.map((g) => ({ value: g.id, label: g.name }))}
                                value={form.skill_group_id}
                                onChange={(val) => setForm((prev) => ({ ...prev, skill_group_id: val }))}
                                placeholder="Select group..."
                                searchPlaceholder="Search skill groups..."
                                emptyText="No skill groups found."
                                addTo="/dashboard/skills/groups/create"
                                addLabel="Add Skill Group"
                            />
                        </Field>
                        <Field label="Skill Name" error={fieldErrors.name}>
                            <input
                                type="text"
                                required
                                value={form.name}
                                onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                                className={INPUT_CLASS}
                            />
                        </Field>
                        <Field label="SVG Icon" error={fieldErrors.icon}>
                            <FileDropzone
                                value={icon}
                                onChange={setIcon}
                                currentUrl={getMediaUrl(currentIcon)}
                                accept=".svg,image/svg+xml"
                                required={!isEdit}
                                isIcon
                                hint={isEdit ? 'Optional .svg file (max 2MB) — click or drag & drop' : 'Required .svg file (max 2MB) — click or drag & drop'}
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
                                {isEdit ? 'Save Changes' : 'Create Item'}
                            </button>
                        </div>
                    </form>
                </FormCard>
            )}
        </div>
    );
}
