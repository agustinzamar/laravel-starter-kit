import Heading from '@/components/heading.jsx';
import AppLayout from '@/layouts/app-layout.jsx';
import { Head } from '@inertiajs/react';

const breadcrumbs = [
    {
        title: 'Inicio',
        href: '/',
    },
];

export default function Dashboard({ auth: { user } }) {
    return (
        <>
            <Head title="Inicio" />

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
                </div>
            </div>
        </>
    );
}

Dashboard.layout = (page) => <AppLayout breadcrumbs={breadcrumbs} children={page} />;
