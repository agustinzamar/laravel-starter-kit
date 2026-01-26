import HeadingSmall from '@/components/heading-small.jsx';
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

            <HeadingSmall title="Crear rol" description="Asigná los permisos correspondientes al nuevo rol que vas a crear." />

            <RoleForm permissions={permissions} submitRoute={route('roles.store')} method="post" />
        </SecurityLayout>
    );
}

RolesCreate.layout = (page) => <AppLayout children={page} breadcrumbs={breadcrumbs} />;
