import { Permission } from '@/components/auth/permission.jsx';
import Heading from '@/components/heading';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { PermissionEnum } from '@/enums/PermissionEnum.js';
import { cn } from '@/lib/utils';
import { Link } from '@inertiajs/react';
import { ShieldIcon, UsersIcon } from 'lucide-react';

export default function SecurityLayout({ children }) {
    // When server-side rendering, we only render the layout on the client...
    if (typeof window === 'undefined') {
        return null;
    }

    return (
        <div className="px-4 py-6">
            <Heading title="Seguridad" description="Gestiona roles y acceso al sistema" />

            <div className="flex flex-col space-y-8 lg:flex-row lg:space-y-0 lg:space-x-12">
                <aside className="w-full max-w-xl lg:w-48">
                    <nav className="flex flex-col space-y-1 space-x-0">
                        <Permission validPermissions={[PermissionEnum.UsersView]}>
                            <Link
                                as={Button}
                                size="sm"
                                variant="ghost"
                                href={route('users.index')}
                                prefetch
                                className={cn('w-full justify-start', {
                                    'bg-muted': route().current().startsWith('users'),
                                })}
                            >
                                <UsersIcon className="size-4 mr-1" /> Usuarios
                            </Link>
                        </Permission>
                        <Permission validPermissions={[PermissionEnum.RolesView]}>
                            <Link
                                as={Button}
                                size="sm"
                                variant="ghost"
                                href={route('roles.index')}
                                prefetch
                                className={cn('w-full justify-start', {
                                    'bg-muted': route().current().startsWith('roles'),
                                })}
                            >
                                <ShieldIcon className="size-4 mr-1" /> Roles
                            </Link>
                        </Permission>
                    </nav>
                </aside>

                <Separator className="my-6 md:hidden" />

                <div className="flex-1">
                    <section className="space-y-12">{children}</section>
                </div>
            </div>
        </div>
    );
}
