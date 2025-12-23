import { hasPermission } from '@/lib/auth.js';
import { usePage } from '@inertiajs/react';

export const Permission = ({ validPermissions = [], children, fallback }) => {
    const {
        auth: { user },
    } = usePage().props;

    if (!hasPermission(user, validPermissions)) {
        return fallback;
    }

    return children;
};
