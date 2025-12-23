import { DashboardQuickAction } from '@/components/dashboard-quick-action.jsx';
import { PlaceholderPattern } from '@/components/ui/placeholder-pattern.jsx';
import { Separator } from '@/components/ui/separator.jsx';
import { CreditCardIcon, StoreIcon, UsersIcon } from 'lucide-react';

export const AdminDashboard = () => {
    return (
        <div className="flex flex-col gap-6">
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl">
                <div className="grid auto-rows-min gap-4 md:grid-cols-3"></div>

                <Separator />

                <div className="border-sidebar-border/70 dark:border-sidebar-border relative w-full h-96 overflow-hidden rounded-xl border hidden md:block">
                    <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
                </div>
            </div>
        </div>
    );
};
