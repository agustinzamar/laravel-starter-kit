import { Permission } from '@/components/auth/permission.jsx';
import { SidebarMenuButton, SidebarMenuItem, useSidebar } from '@/components/ui/sidebar.jsx';
import { Link } from '@inertiajs/react';

export const SidebarLinkItem = ({ title, href, icon: Icon, isActive, validPermissions }) => {
    const sidebar = useSidebar();

    return (
        <Permission validPermissions={validPermissions}>
            <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={isActive} onClick={() => sidebar.setOpenMobile(false)}>
                    <Link href={href} prefetch>
                        {Icon && <Icon />}
                        <span>{title}</span>
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
        </Permission>
    );
};
