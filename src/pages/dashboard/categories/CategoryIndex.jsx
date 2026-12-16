import { useCallback } from 'react';
import { api } from '../../../lib/api';
import TaxonomyIndex from '../../../components/dashboard/TaxonomyIndex';

export default function CategoryIndex() {
    const loadPage = useCallback(async (params) => (await api.getCategories(params))?.categories, []);
    return (
        <TaxonomyIndex
            label="Categories"
            basePath="/dashboard/categories"
            loadPage={loadPage}
            removeItem={api.deleteCategory}
        />
    );
}
