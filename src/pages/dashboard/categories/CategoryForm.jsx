import { useCallback } from 'react';
import { api } from '../../../lib/api';
import TaxonomyForm from '../../../components/dashboard/TaxonomyForm';

export default function CategoryForm() {
    const loadList = useCallback(async () => (await api.getCategories())?.categories?.data || [], []);
    return (
        <TaxonomyForm
            label="Categories"
            singular="Category"
            basePath="/dashboard/categories"
            loadList={loadList}
            createItem={api.createCategory}
            updateItem={api.updateCategory}
        />
    );
}
