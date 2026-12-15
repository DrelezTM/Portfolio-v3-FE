import { useCallback } from 'react';
import { api } from '../../../lib/api';
import TaxonomyIndex from '../../../components/dashboard/TaxonomyIndex';

export default function CategoryIndex() {
    const loadList = useCallback(async () => (await api.getCategories())?.categories?.data || [], []);
    return (
        <TaxonomyIndex
            label="Categories"
            basePath="/dashboard/categories"
            loadList={loadList}
            removeItem={api.deleteCategory}
        />
    );
}
