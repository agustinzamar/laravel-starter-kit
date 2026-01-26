import { AdminDashboard } from '@/components/dashboard/admin-dashboard.jsx';
import Heading from '@/components/heading.jsx';
import { Button } from '@/components/ui/button.jsx';
import { PermissionEnum } from '@/enums/RoleEnum.js';
import AppLayout from '@/layouts/app-layout.jsx';
import { hasPermission } from '@/lib/auth.js';
import { Head, Link } from '@inertiajs/react';
import { ImportIcon } from 'lucide-react';

const breadcrumbs = [
    {
        title: 'Inicio',
        href: '/',
    },
];

export default function Dashboard({ auth: { user } }) {
    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between">
                <Heading
                    title={
                        <span>
                            <i className="mr-2">👋</i> Hola {user.name}
                        </span>
                    }
                    description="Bienvenido de nuevo a tu panel de control"
                    className="mb-0"
                />

                <div className="hidden md:block">
                    <Link as={Button} href={route('imports.create')} prefetch>
                        <ImportIcon /> Importar Datos
                    </Link>
                </div>
            </div>
            {hasPermission(user, [PermissionEnum.ADMIN]) && <AdminDashboard />}
        </div>
    );
}

Dashboard.layout = (page) => (
    <AppLayout breadcrumbs={breadcrumbs}>
        <Head title="Inicio" /> {page}
    </AppLayout>
);
