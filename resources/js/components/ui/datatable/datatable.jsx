import { DatatableContent } from '@/components/ui/datatable/datatable-content.jsx';
import { DatatableContext } from '@/components/ui/datatable/datatable-context.jsx';
import { DatatableToolbar } from '@/components/ui/datatable/datatable-toolbar.jsx';
import { TablePagination } from '@/components/ui/datatable/table-pagination.jsx';
import React, { useState } from 'react';

export const Datatable = ({
  columns,
  paginator,
  row,
  emptyText,
  resourceName,
  renderAside,
    filtersPanel
}) => {
    const [isLoading, setIsLoading] = useState(false);

    return (
        <section className="flex flex-col">
            <DatatableContext.Provider value={{resourceName, columns, paginator, isLoading, setIsLoading}}>
                <DatatableToolbar renderAside={renderAside} filtersPanel={filtersPanel}/>
                <DatatableContent emptyText={emptyText} row={row}/>
                <TablePagination />
            </DatatableContext.Provider>
        </section>
    );
};
