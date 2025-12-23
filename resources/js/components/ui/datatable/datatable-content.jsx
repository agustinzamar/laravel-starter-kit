import { useDatatableContext } from '@/components/ui/datatable/datatable-context.jsx';
import { DatatableHeader } from '@/components/ui/datatable/table-header.jsx';
import { LoadingSpinner } from '@/components/ui/loading-spinner.jsx';
import { Table, TableBody, TableCell, TableRow } from '@/components/ui/table.jsx';
import { Deferred } from '@inertiajs/react';
import React from 'react';

export const DatatableContent = ({row, emptyText}) => {
    const {paginator, columns, resourceName, isLoading} = useDatatableContext()
    const isEmpty = !paginator?.data || paginator?.data?.length === 0;

    return (
        <div className="relative">
            <Table>
                <DatatableHeader />
                <TableBody>
                    <Deferred
                        fallback={
                            <TableRow>
                                <TableCell colSpan={columns.length} className='py-64 relative'>
                                    <LoadingSpinner/>
                                </TableCell>
                            </TableRow>
                        }
                        data={resourceName}
                    >
                        {isEmpty && (
                            <TableRow>
                                <TableCell colSpan={columns.length} className="text-center text-base">
                                    {emptyText || 'No se encontraron resultados'}
                                </TableCell>
                            </TableRow>
                        )}

                        {paginator?.data?.map(item => {
                            return React.cloneElement(row, {
                                key: item.key || item.id,
                                data: item
                            });
                        })}
                    </Deferred>
                </TableBody>
            </Table>

            {isLoading && (
                <LoadingSpinner/>
            )}
        </div>
    )
}
