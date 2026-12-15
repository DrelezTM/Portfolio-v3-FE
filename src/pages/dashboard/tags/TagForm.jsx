import { useCallback } from 'react';
import { api } from '../../../lib/api';
import TaxonomyForm from '../../../components/dashboard/TaxonomyForm';

export default function TagForm() {
    const loadList = useCallback(async () => (await api.getTags())?.tags?.data || [], []);
    return (
        <TaxonomyForm
            label="Tags"
            singular="Tag"
            basePath="/dashboard/tags"
            loadList={loadList}
            createItem={api.createTag}
            updateItem={api.updateTag}
        />
    );
}
