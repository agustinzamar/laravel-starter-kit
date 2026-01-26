import { Permission } from '@/components/auth/permission.jsx';
import HeadingSmall from '@/components/heading-small.jsx';
import { Button } from '@/components/ui/button.jsx';
import { Datatable } from '@/components/ui/datatable/datatable.jsx';
import { DropdownMenuItem } from '@/components/ui/dropdown-menu.jsx';
import { MoreActionsButton } from '@/components/ui/more-actions-button.jsx';
import { TableCell, TableRow } from '@/components/ui/table.jsx';
import { PermissionEnum } from '@/enums/PermissionEnum.js';
import AppLayout from '@/layouts/app-layout';
import SecurityLayout from '@/layouts/security-layout.jsx';
import { Head, Link } from '@inertiajs/react';
import { PencilIcon, PlusIcon, Trash2Icon } from 'lucide-react';

const breadcrumbs = [
    {
        title: 'Roles',
        href: route('roles.index'),
    },
];

export default function RolesList({ roles }) {
    return (
        <SecurityLayout>
            <Head title="Roles" />

            <div className="mb-4">
                <HeadingSmall title="Listado de roles" description="Listado de todos los roles del sistema" />
            </div>

            <Datatable
                paginator={roles}
                resourceName="roles"
                columns={[
                    { id: 'name', label: 'Nombre', isSortable: true },
                    { id: 'users_count', label: 'Cantidad de Usuarios', isSortable: true },
                    { id: 'permissions', label: 'Permisos' },
                    { id: 'actions', label: '' },
                ]}
                row={<RoleTableRow />}
                renderAside={
                    <Permission validPermissions={[PermissionEnum.RolesCreate]}>
                        <Link href={route('roles.create')} className="w-full sm:w-min">
                            <Button className="w-full">
                                <PlusIcon /> Crear rol
                            </Button>
                        </Link>
                    </Permission>
                }
            />
        </SecurityLayout>
    );
}

RolesList.layout = (page) => <AppLayout children={page} breadcrumbs={breadcrumbs} />;

const RoleTableRow = ({ data: role }) => (
    <TableRow>
        <TableCell>{role.display_name}</TableCell>
        <TableCell>{role.users_count}</TableCell>
        <TableCell>
            <span className="block max-w-lg text-wrap">{role.permissions.map((p) => p.display_name).join(', ')}</span>
        </TableCell>
        <TableCell className="text-right !text-nowrap">
            <Permission validPermissions={[PermissionEnum.RolesUpdate]}>
                <Link href={route('roles.edit', role.id)} prefetch>
                    <Button size="sm" variant="ghost">
                        <PencilIcon />
                    </Button>
                </Link>
            </Permission>
            <Permission validPermissions={[PermissionEnum.RolesDelete]}>
                <MoreActionsButton>
                    <DropdownMenuItem asChild variant="destructive">
                        <Link method="delete" href={route('roles.destroy', role.id)} only={['roles', 'messages']}>
                            <Trash2Icon className="mr-1" />
                            Eliminar
                        </Link>
                    </DropdownMenuItem>
                </MoreActionsButton>
            </Permission>
        </TableCell>
    </TableRow>
);
