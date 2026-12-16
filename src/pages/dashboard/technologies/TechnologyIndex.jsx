import { useCallback } from 'react';
import { api } from '../../../lib/api';
import TaxonomyIndex from '../../../components/dashboard/TaxonomyIndex';

export default function TechnologyIndex() {
    const loadPage = useCallback(async (params) => (await api.getTechnologies(params))?.technologies, []);
    return (
        <TaxonomyIndex
            label="Technologies"
            basePath="/dashboard/technologies"
            loadPage={loadPage}
            removeItem={api.deleteTechnology}
        />
    );
}
