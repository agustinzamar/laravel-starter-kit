import { useDatatableContext } from '@/components/ui/datatable/datatable-context.jsx';
import { DatatableFilters } from '@/components/ui/datatable/datatable-filters.jsx';
import { Input } from '@/components/ui/input.jsx';
import { router } from '@inertiajs/react';
import { SearchIcon } from 'lucide-react';
import React, { useCallback, useEffect, useRef, useState } from 'react';

export const DatatableToolbar = ({renderAside, filtersPanel}) => {
    const {resourceName, isLoading, setIsLoading} = useDatatableContext();
    const [query, setQuery] = useState(route().params.filters?.query || null);
    const debounceTimerRef = useRef(null);

    // Debounced search function
    const debouncedSearch = useCallback((searchQuery) => {
        if (searchQuery === null) return;

        if (debounceTimerRef.current) {
            clearTimeout(debounceTimerRef.current);
        }

        debounceTimerRef.current = setTimeout(() => {
            setIsLoading(true);
            router.reload({
                data: {
                    ...route().params,
                    page:1,
                    filters: {
                        ...route().params.filters,
                        query: searchQuery
                    }
                },
                replace: true,
                only: [resourceName],
                onFinish: () => setIsLoading(false),
            });
        }, 500); // 500ms debounce delay
    }, [resourceName, setIsLoading]);

    // Effect to trigger search when query changes
    useEffect(() => {
        debouncedSearch(query);

        // Cleanup function to clear the timeout when component unmounts
        return () => {
            if (debounceTimerRef.current) {
                clearTimeout(debounceTimerRef.current);
            }
        };
    }, [query, debouncedSearch]);

    return (
        <div className="flex flex-col-reverse md:flex-row md:justify-between md:items-center gap-2 mb-4">
            <div className="flex flex-row gap-2 md:col-span-2">
                <div className="relative w-full md:w-sm">
                    <Input
                        className="w-full pl-10"
                        placeholder="Buscar..."
                        value={query || ''}
                        onChange={e => setQuery(e.target.value)}
                    />
                    <SearchIcon className="h-5 w-5 text-gray-500 absolute top-1/2 -translate-y-1/2 left-2" />
                    {isLoading && (
                        <div className="absolute right-3 top-1/2 -translate-y-1/2">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width={16}
                                height={16}
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="animate-spin text-primary"
                            >
                                <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                            </svg>
                        </div>
                    )}
                </div>
                {filtersPanel && <DatatableFilters filtersPanel={filtersPanel} />}
            </div>
            <div className="flex items-center justify-end">
                {renderAside && renderAside}
            </div>
        </div>
    )
}
