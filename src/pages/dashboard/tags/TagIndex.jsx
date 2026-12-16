import { useCallback } from 'react';
import { api } from '../../../lib/api';
import TaxonomyIndex from '../../../components/dashboard/TaxonomyIndex';

export default function TagIndex() {
    const loadPage = useCallback(async (params) => (await api.getTags(params))?.tags, []);
    return (
        <TaxonomyIndex
            label="Tags"
            basePath="/dashboard/tags"
            loadPage={loadPage}
            removeItem={api.deleteTag}
        />
    );
}
