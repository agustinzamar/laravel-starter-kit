import { Permission } from '@/components/auth/permission';
import Heading from '@/components/heading';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { cn, isActiveUrl } from '@/lib/utils';
import { Link } from '@inertiajs/react';

const sidebarNavItems = [
    {
        title: 'Datos personales',
        url: route('profile.edit'),
        icon: null,
    },
    {
        title: 'Contraseña',
        url: route('password.edit'),
        icon: null,
    },
    {
        title: 'Apariencia',
        url: route('appearance'),
        icon: null,
    },
];

export default function ProfileLayout({ children }) {
    // When server-side rendering, we only render the layout on the client...
    if (typeof window === 'undefined') {
        return null;
    }

    return (
        <div className="">
            <Heading title="Configuración" description="Gestiona las preferencias de tu perfil y cuenta" />
            <div className="flex flex-col space-y-8 lg:flex-row lg:space-y-0 lg:space-x-12">
                <aside className="w-full max-w-xl lg:w-48">
                    <nav className="flex flex-col space-y-1 space-x-0">
                        {sidebarNavItems.map((item) => (
                            <Permission key={item.url} validRoles={item.roles} allowAdmin={item.allowAdmin}>
                                <Button
                                    size="sm"
                                    variant="ghost"
                                    asChild
                                    className={cn('w-full justify-start', {
                                        'bg-muted': isActiveUrl(item.url),
                                    })}
                                >
                                    <Link href={item.url} prefetch>
                                        {item.title}
                                    </Link>
                                </Button>
                            </Permission>
                        ))}
                    </nav>
                </aside>
                <Separator className="my-6 md:hidden" />
                <div className="flex-1 md:max-w-2xl">
                    <section className="max-w-xl space-y-12">{children}</section>
                </div>
            </div>
        </div>
    );
}
