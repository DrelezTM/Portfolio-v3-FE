import { useCallback } from 'react';
import { api } from '../../../lib/api';
import TaxonomyIndex from '../../../components/dashboard/TaxonomyIndex';

export default function TechnologyIndex() {
    const loadList = useCallback(async () => (await api.getTechnologies())?.technologies?.data || [], []);
    return (
        <TaxonomyIndex
            label="Technologies"
            basePath="/dashboard/technologies"
            loadList={loadList}
            removeItem={api.deleteTechnology}
        />
    );
}
