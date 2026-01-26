import { Head } from '@inertiajs/react';

import AppearanceTabs from '@/components/appearance-tabs';
import HeadingSmall from '@/components/heading-small';

import AppLayout from '@/layouts/app-layout';
import ProfileLayout from '@/layouts/profile-layout.jsx';

const breadcrumbs = [
    {
        title: 'Appearance settings',
        href: '/settings/appearance',
    },
];

export default function Appearance() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Apariencia" />

            <ProfileLayout>
                <div className="space-y-6">
                    <HeadingSmall title="Configuración de apariencia" description="Actualizá tus preferencias sobre la apariencia del sistema" />
                    <AppearanceTabs />
                </div>
            </ProfileLayout>
        </AppLayout>
    );
}
