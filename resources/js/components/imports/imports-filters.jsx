import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { getImportStatusOptions } from '@/enums/ImportStatusEnum';
import { getImportTypeOptions } from '@/enums/ImportTypeEnum';
import { router } from '@inertiajs/react';
import { useState } from 'react';

export function ImportsFilters() {
    const [filters, setFilters] = useState({
        type: '',
        status: '',
    });

    const handleFilterChange = (key, value) => {
        const newFilters = { ...filters, [key]: value };
        setFilters(newFilters);

        router.get(route('imports.index'), Object.fromEntries(Object.entries(newFilters).filter(([_, v]) => v !== '')), { preserveState: true });
    };

    const typeOptions = getImportTypeOptions();
    const statusOptions = getImportStatusOptions();

    return (
        <div className="w-full space-y-4">
            <Select value={filters.type} onValueChange={(value) => handleFilterChange('type', value)}>
                <SelectTrigger>
                    <SelectValue placeholder="Todos los tipos" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">Todos los tipos</SelectItem>
                    {typeOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                            {option.label}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>

            <Select value={filters.status} onValueChange={(value) => handleFilterChange('status', value)}>
                <SelectTrigger>
                    <SelectValue placeholder="Todos los estados" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">Todos los estados</SelectItem>
                    {statusOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                            {option.label}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    );
}
