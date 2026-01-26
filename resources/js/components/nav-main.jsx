import { SidebarGroup, SidebarGroupLabel, SidebarMenu } from '@/components/ui/sidebar';
import { PermissionEnum } from '@/enums/PermissionEnum.js';
import { SidebarLinkItem } from '@/layouts/app/sidebar-link-item.jsx';
import { HomeIcon, ShieldIcon } from 'lucide-react';

export function NavMain() {
    return (
        <SidebarGroup className="px-2 py-0">
            <SidebarGroupLabel>Menú</SidebarGroupLabel>
            <SidebarMenu>
                <SidebarLinkItem title="Inicio" icon={HomeIcon} href={route('dashboard')} isActive={route().current('dashboard')} />

                <SidebarLinkItem
                    title="Seguridad"
                    validPermissions={[PermissionEnum.UsersView, PermissionEnum.RolesView]}
                    icon={ShieldIcon}
                    href={route('users.index')}
                    isActive={route().current().startsWith('users')}
                />
            </SidebarMenu>
        </SidebarGroup>
    );
}
