import { SidebarGroup, SidebarGroupLabel, SidebarMenu } from '@/components/ui/sidebar';
import { PermissionEnum } from '@/enums/PermissionEnum.js';
import { SidebarLinkItem } from '@/layouts/app/sidebar-link-item.jsx';
import { FenceIcon, FileUp, HomeIcon, PawPrintIcon, ShieldIcon } from 'lucide-react'; // Added PawPrintIcon

export function NavMain() {
    return (
        <SidebarGroup className="px-2 py-0">
            <SidebarGroupLabel>Menú</SidebarGroupLabel>
            <SidebarMenu>
                <SidebarLinkItem title="Inicio" icon={HomeIcon} href={route('dashboard')} isActive={route().current('dashboard')} />
                <SidebarLinkItem
                    title="Importaciones"
                    validPermissions={[PermissionEnum.ImportsView]}
                    icon={FileUp}
                    href={route('imports.index')}
                    isActive={route().current().startsWith('imports')}
                />
                <SidebarLinkItem
                    title="Corrales"
                    validPermissions={[PermissionEnum.PensView]}
                    icon={FenceIcon}
                    href={route('pens.index')}
                    isActive={route().current().startsWith('pens')}
                />
                <SidebarLinkItem
                    title="Animales"
                    validPermissions={[PermissionEnum.AnimalsView]}
                    icon={PawPrintIcon}
                    href={route('animals.index')}
                    isActive={route().current().startsWith('animals')}
                />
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
