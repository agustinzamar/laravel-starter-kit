import { useDatatableContext } from '@/components/ui/datatable/datatable-context.jsx';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx';
import { Link, router } from '@inertiajs/react';
import { ChevronFirstIcon, ChevronLastIcon, ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';


export const TablePagination = () => {
    const {resourceName, paginator} = useDatatableContext();
    const isEmpty = !paginator?.data || paginator?.data?.length === 0;

    function handleNavigation(page) {
        router.reload(
            {
                replace: true,
                preserveScroll: true,
                preserveState: true,
                only: [resourceName],
                data: {
                    ...route().params,
                    page
                }
            }
        );
    }

    function handleChangePerPage(perPage) {
        router.reload(
            {
                replace: true,
                preserveScroll: true,
                preserveState: true,
                only: [resourceName],
                data: {
                    ...route().params,
                    per_page: perPage
                }
            }
        );
    }

    if (isEmpty || !paginator.links) {
        return null;
    }

    return (
        <div className="w-full flex flex-col-reverse sm:flex-row items-center justify-between gap-2 mt-4">
            <p className="text-nowrap text-xs lg:text-sm">
                Mostrando desde {paginator.from || 0} - {paginator.to || 0} de {paginator.total || 0} resultados
            </p>

            <div className="flex flex-row items-center w-full justify-center sm:justify-end gap-4">
                <div className="hidden md:flex items-center gap-2">
                    <label className="text-nowrap text-xs lg:text-sm">Página actual</label>
                    <Select
                        defaultValue={paginator.current_page}
                        onValueChange={handleNavigation}
                    >
                        <SelectTrigger>
                            <SelectValue placeholder="Página" />
                        </SelectTrigger>
                        <SelectContent>
                            {Array.from({ length: paginator.last_page }, (_, i) => i + 1).map(page => (
                                <SelectItem key={page} value={page}>{page}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                <div className="hidden md:flex items-center gap-2">
                    <label className="text-nowrap text-xs lg:text-sm">Filas por página</label>
                    <Select
                        defaultValue={paginator.per_page.toString()}
                        onValueChange={handleChangePerPage}
                    >
                        <SelectTrigger>
                            <SelectValue placeholder="Filas" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="15">15</SelectItem>
                            <SelectItem value="25">25</SelectItem>
                            <SelectItem value="50">50</SelectItem>
                            <SelectItem value="100">100</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                <div
                    className="flex justify-between items-center rounded-md shadow-input ring-1 ring-input"
                >
                    <Link
                        href={paginator.first_page_url || ''} className="px-2 py-1.5 hover:bg-muted/50" preserveState
                        preserveScroll
                        prefetch
                        only={[resourceName]}
                    >
                        <span className="sr-only">Next</span>
                        <ChevronFirstIcon className="text-slate-500 hover:text-slate-900" />
                    </Link>
                    <Link
                        href={paginator.prev_page_url || ''} className="px-2 py-1.5 hover:bg-muted/50" preserveState
                        preserveScroll
                        prefetch
                        only={[resourceName]}
                    >
                        <span className="sr-only">Next</span>
                        <ChevronLeftIcon className="text-slate-500 hover:text-slate-900" />
                    </Link>
                    <Link
                        href={paginator.next_page_url || ''} className="px-2 py-1.5 hover:bg-muted/50" preserveState
                        preserveScroll
                        prefetch
                        only={[resourceName]}
                    >
                        <span className="sr-only">Next</span>
                        <ChevronRightIcon className="text-slate-500 hover:text-slate-900" />
                    </Link>
                    <Link
                        href={paginator.last_page_url || ''} className="px-2 py-1.5 hover:bg-muted/50" preserveState
                        preserveScroll
                        prefetch
                        only={[resourceName]}
                    >
                        <span className="sr-only">Next</span>
                        <ChevronLastIcon className="text-slate-500 hover:text-slate-900" />
                    </Link>
                </div>
            </div>
        </div>
    );
};
