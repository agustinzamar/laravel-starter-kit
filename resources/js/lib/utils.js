import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
    return twMerge(clsx(inputs));
}

export const isActiveUrl = (itemUrl) => {
    const currentUrl = new URL(window.location.href);
    const targetUrl = new URL(itemUrl, window.location.origin);

    const currentPath = currentUrl.pathname.replace(/\/$/, '');
    const targetPath = targetUrl.pathname.replace(/\/$/, '');

    // Special case for root path
    if (targetPath === '') {
        return currentPath === '';
    }
    // Solo activo si es exactamente igual
    return currentPath === targetPath;
};
