import RoleForm from '@/components/roles/role-form.jsx';
import AppLayout from '@/layouts/app-layout';
import SecurityLayout from '@/layouts/security-layout.jsx';
import { Head } from '@inertiajs/react';
import React from 'react';

const breadcrumbs = [
    {
        title: 'Roles',
        href: route('roles.index'),
    },
    {
        title: 'Crear',
    },
];

export default function RolesCreate({ permissions }) {
    return (
        <SecurityLayout>
            <Head title="Crear rol" />
            <div className="mb-4">
                <h1 className="text-2xl font-bold">Crear Rol</h1>
            </div>

            <RoleForm permissions={permissions} submitRoute={route('roles.store')} method="post" />
        </SecurityLayout>
    );
}

RolesCreate.layout = (page) => <AppLayout children={page} breadcrumbs={breadcrumbs} />;
