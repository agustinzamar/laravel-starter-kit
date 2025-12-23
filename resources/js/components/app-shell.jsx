import { SidebarProvider } from '@/components/ui/sidebar';
import { useMediaQuery } from '@/hooks/use-media-query.jsx';
import { useState } from 'react';

export function AppShell({ children, variant = 'header' }) {
    const isDesktop = useMediaQuery('(min-width: 1366px)');
    const [isOpen, setIsOpen] = useState(() => {
        if (typeof window === 'undefined') return true;
        const stored = localStorage.getItem('sidebar');
        return stored === null ? isDesktop : stored !== 'false';
    });

    const handleSidebarChange = (open) => {
        setIsOpen(open);
        if (typeof window !== 'undefined') {
            localStorage.setItem('sidebar', String(open));
        }
    };

    if (variant === 'header') {
        return <div className="flex min-h-screen w-full flex-col">{children}</div>;
    }

    return (
        <SidebarProvider defaultOpen={isOpen} open={isOpen} onOpenChange={handleSidebarChange}>
            {children}
        </SidebarProvider>
    );
}
