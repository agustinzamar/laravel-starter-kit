import { Button } from '@/components/ui/button.jsx';
import { Link } from '@inertiajs/react';
import { clsx } from 'clsx';
import { ChevronFirstIcon, ChevronLastIcon, ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';

const renderLabel = (label) => {
    if (typeof label === 'object') {
        return label;
    }

    return label;
};

export const Pagination = ({ paginator, resourceName }) => {
    const isEmpty = !paginator?.data || paginator?.data?.length === 0;

    if (isEmpty || !paginator.links) return null;

    const renderButton = (link) => {
        if (link.url === null) {
            return (
                <Button
                    key={crypto.randomUUID()}
                    size="xs"
                    s
                    disabled
                    className="rounded-full w-10 h-10 text-base bg-white text-primary border-primary shadow-sm"
                >
                    {renderLabel(link.label)}
                </Button>
            );
        }

        return (
            <Link
                preserveState
                preserveScroll
                only={[resourceName]}
                prefetch
                href={link.url || '#'}
                key={crypto.randomUUID()}
                className={clsx(
                    'rounded-full w-10 h-10 text-base shadow-sm transition-colors duration-200 grid place-items-center border border-primary',
                    {
                        'bg-primary text-white shadow-md': link.active,
                        'bg-white text-primary hover:bg-primary/10': !link.active,
                    },
                )}
            >
                {renderLabel(link.label)}
            </Link>
        );
    };

    return (
        <div className="flex items-center justify-center gap-2 mt-6">
            {renderButton({
                url: 1 !== paginator.current_page ? paginator.first_page_url : null,
                label: <ChevronFirstIcon />,
                active: paginator.first_page === paginator.current_page,
            })}

            {renderButton({
                url: 1 !== paginator.prev_page ? paginator.prev_page_url : null,
                label: <ChevronLeftIcon />,
                active: paginator.first_page === paginator.current_page,
            })}

            <div className="items-center gap-2 hidden lg:flex">
                {paginator.links
                    .toSpliced(0, 1) // Remove the previous link
                    .toSpliced(-1, 1) // Remove the next link
                    .map((link) => renderButton(link))}
            </div>
            <span className="lg:hidden flex gap-2">
                {renderButton({
                    url: '#',
                    label: paginator.current_page,
                    active: true,
                })}
            </span>

            {renderButton({
                url: paginator.last_page !== paginator.next_page ? paginator.next_page_url : null,
                label: <ChevronRightIcon />,
                active: false,
            })}

            {renderButton({
                url: paginator.last_page !== paginator.current_page ? paginator.last_page_url : null,
                label: <ChevronLastIcon />,
                active: paginator.last_page === paginator.current_page,
            })}
        </div>
    );
};
