import { Button } from '@/components/ui/button.jsx';
import { LoadingSpinner } from '@/components/ui/loading-spinner.jsx';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover.jsx';
import { Link, router } from '@inertiajs/react';
import { formatDate } from 'date-fns';
import { BellIcon } from 'lucide-react';
import { useState } from 'react';

export const NotificationsBell = ({ notifications = [] }) => {
    const [isLoading, setIsLoading] = useState(false);

    function handleRead(id = null) {
        setTimeout(() => {
            router.delete(route('notifications.destroy', id), {
                only: ['auth'],
                preserveState: true,
                preserveScroll: true,
                onStart: () => setIsLoading(true),
                onFinish: () => setIsLoading(false),
            });
        }, 100);
    }

    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button variant="ghost" size="icon" className="h-9 w-9 relative">
                    <BellIcon className="h-5 w-5" />
                    {notifications.length > 0 && <span className="bg-primary rounded-full h-2 w-2 absolute top-1 right-1"></span>}
                </Button>
            </PopoverTrigger>
            <PopoverContent align="end" className="min-w-min max-w-sm p-0">
                {isLoading && <LoadingSpinner />}
                {notifications.length > 0 ? (
                    <div>
                        <div className="flex justify-between items-center mb-2 gap-12 pt-4 px-4">
                            <span className="font-semibold text-base">Notificaciones</span>
                            <Button onClick={() => handleRead()} className="text-foreground !no-underline !text-xs !px-0" variant="link" size="sm">
                                Marcar todas como leídas
                            </Button>
                        </div>
                        <ul className="divide-y divide-muted-foreground/10 max-h-80 overflow-y-auto px-1">
                            {notifications.map((n) => (
                                <li key={n.id} onClick={() => handleRead(n.id)}>
                                    <Link
                                        className="py-3 px-4 flex flex-col gap-1 transition-colors duration-200 rounded-md group cursor-pointer w-full text-left"
                                        href={n.data.href}
                                        tabIndex={0}
                                    >
                                        <div className="flex justify-between items-center mb-1 gap-2">
                                            <span className="flex-1 font-medium text-primary hover:underline text-sm !no-underline bg-transparent">
                                                {n.data.title}
                                            </span>
                                            <span className="text-xs text-muted-foreground">{formatDate(n.created_at, 'dd/MM/yyyy')}</span>
                                        </div>
                                        <span className="text-xs text-foreground">{n.data.description}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center pt-12 pb-8">
                        <span className="bg-primary/10 rounded-full p-3 mb-2">
                            <BellIcon size={48} className="text-primary/30" />
                        </span>
                        <div className="p-4 text-center">
                            <p className="text-sm text-foreground mb-2 font-medium">¡Nada nuevo por acá!</p>
                            <p className="text-xs text-muted-foreground">
                                No tenés notificaciones pendientes. Te avisaremos cuando haya algo que revisar.
                            </p>
                        </div>
                    </div>
                )}
            </PopoverContent>
        </Popover>
    );
};
