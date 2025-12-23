import { Button } from '@/components/ui/button.jsx';
import { useDatatableContext } from '@/components/ui/datatable/datatable-context.jsx';
import { ResponsiveSheet } from '@/components/ui/responsive-sheet.jsx';
import { router, useForm } from '@inertiajs/react';
import { FilterIcon } from 'lucide-react';
import React, { cloneElement, useState } from 'react';

export const DatatableFilters = ({filtersPanel}) => {
    const {resourceName, isLoading} = useDatatableContext();
    const form = useForm(route().params?.filters || {})
    const [open, setOpen] = useState(false)

    function handleFilter(e){
        e.preventDefault();

        setOpen(false);
        router.get(location.pathname, {
            ...route().params,
            page: 1,
            filters: form.data,
        }, {
            replace: true,
            preserveState: true,
            preserveScroll: true,
            only: [resourceName],
        })
    }

    function handleClearFilters(){
        setOpen(false);
        form.reset();
        router.get(location.pathname, {
            ...route().params,
            page: 1,
            filters: {},
        }, {
            replace: true,
            preserveState: true,
            preserveScroll: true,
            only: [resourceName],
        })
    }

    return (
        <ResponsiveSheet
            open={open}
            onOpenChange={setOpen}
            title='Filtros'
            trigger={<Button variant='outline'><FilterIcon /> <span className="hidden md:block">Filtros</span></Button>}
            content={
                <form className="px-4" onSubmit={handleFilter}>
                    {filtersPanel && cloneElement(filtersPanel, {form})}
                    <div className="flex flex-col-reverse gap-2 mt-6 lg:gap-4 lg:flex-row">
                        <Button disabled={isLoading} onClick={handleClearFilters} className='grow' variant='outline' type='button'>Borrar</Button>
                        <Button disabled={isLoading} className='grow' >Aplicar filtros</Button>
                    </div>
                </form>
            }
        />
    )
}