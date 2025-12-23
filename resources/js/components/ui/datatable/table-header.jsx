import { useDatatableContext } from '@/components/ui/datatable/datatable-context.jsx';
import { TableHead, TableHeader, TableRow } from '@/components/ui/table.jsx';
import { router } from '@inertiajs/react';
import { clsx } from 'clsx';
import { ArrowDownIcon, ArrowUpDownIcon, ArrowUpIcon } from 'lucide-react';

export const DatatableHeader = () => {
    const {resourceName, columns} = useDatatableContext()
    const { field, direction } = route().params?.sort ?? {};

    function handleSort(columnId) {
        const newDirection = field === columnId && direction === 'asc' ? 'desc' : 'asc';

        router.get(
            route(route().current()),
            {
                ...route().params,
                sort: { field: columnId, direction: newDirection }
            },
            {
                replace: true,
                preserveState: true,
                preserveScroll: true,
                only: [resourceName]
            }
        );
    }

    return (
        <TableHeader>
            <TableRow>
                {columns.map(column => (
                    <TableHead
                        key={column.id}
                        onClick={() => column.isSortable && handleSort(column.id)}
                        className={clsx(column.className, 'group', {
                            'cursor-pointer': column.isSortable
                        })}
                    >
                        <div className="flex items-center gap-2">
                            {column.label}
                            {column.isSortable && (
                                <>
                                    <ArrowUpDownIcon
                                        className={clsx('h-3 w-3 transition-all duration-100 invisible group-hover:visible', {
                                            '!hidden': field === column.id
                                        })}
                                    />
                                    <ArrowUpIcon
                                        className={clsx('h-3 w-3', {
                                            hidden: field !== column.id || direction === 'desc'
                                        })}
                                    />
                                    <ArrowDownIcon
                                        className={clsx('h-3 w-3', {
                                            hidden: field !== column.id || direction === 'asc'
                                        })}
                                    />
                                </>
                            )}
                        </div>
                    </TableHead>
                ))}
            </TableRow>
        </TableHeader>
    );
};
