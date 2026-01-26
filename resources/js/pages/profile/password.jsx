import { UpdatePasswordForm } from '@/components/update-password-form.jsx';
import AppLayout from '@/layouts/app-layout';
import ProfileLayout from '@/layouts/profile-layout.jsx';
import { Head } from '@inertiajs/react';

const breadcrumbs = [
    {
        title: 'Configuración de contraseña',
        href: '/settings/password',
    },
];

export default function Password() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Configuración de contraseña" />

            <ProfileLayout>
                <UpdatePasswordForm />
            </ProfileLayout>
        </AppLayout>
    );
}
