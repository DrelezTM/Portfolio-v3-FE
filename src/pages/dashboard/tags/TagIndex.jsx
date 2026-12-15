import { useCallback } from 'react';
import { api } from '../../../lib/api';
import TaxonomyIndex from '../../../components/dashboard/TaxonomyIndex';

export default function TagIndex() {
    const loadList = useCallback(async () => (await api.getTags())?.tags?.data || [], []);
    return (
        <TaxonomyIndex
            label="Tags"
            basePath="/dashboard/tags"
            loadList={loadList}
            removeItem={api.deleteTag}
        />
    );
}
