import { useCallback } from 'react';
import { api } from '../../../lib/api';
import TaxonomyForm from '../../../components/dashboard/TaxonomyForm';

export default function TechnologyForm() {
    const loadList = useCallback(async () => (await api.getTechnologies())?.technologies?.data || [], []);
    return (
        <TaxonomyForm
            label="Technologies"
            singular="Technology"
            basePath="/dashboard/technologies"
            loadList={loadList}
            createItem={api.createTechnology}
            updateItem={api.updateTechnology}
        />
    );
}
