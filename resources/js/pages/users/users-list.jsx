import { Permission } from '@/components/auth/permission.jsx';
import HeadingSmall from '@/components/heading-small.jsx';
import { Avatar, AvatarImage } from '@/components/ui/avatar.jsx';
import { Button } from '@/components/ui/button.jsx';
import { Datatable } from '@/components/ui/datatable/datatable.jsx';
import { DropdownMenuItem } from '@/components/ui/dropdown-menu.jsx';
import { MoreActionsButton } from '@/components/ui/more-actions-button.jsx';
import { TableCell, TableRow } from '@/components/ui/table.jsx';
import RoleBadge from '@/components/users/role-badge.jsx';
import { PermissionEnum } from '@/enums/PermissionEnum.js';
import AppLayout from '@/layouts/app-layout.jsx';
import { Head, Link } from '@inertiajs/react';
import { PencilIcon, PlusIcon, Trash2Icon } from 'lucide-react';

const breadcrumbs = [
    {
        title: 'Usuarios',
        href: route('users.index'),
    },
];

export default function UsersList({ users }) {
    return (
        <div>
            <Head title="Usuarios" />

            <div className="mb-4">
                <HeadingSmall title="Listado de usuarios" description="Listado de todos los usuarios del sistema" />
            </div>

            <Datatable
                paginator={users}
                resourceName="users"
                columns={[
                    { id: 'name', label: 'Nombre', isSortable: true },
                    { id: 'dni', label: 'DNI', isSortable: true },
                    { id: 'email', label: 'Email', isSortable: true },
                    { id: 'roles', label: 'Roles', isSortable: true },
                    { id: 'actions', label: '' },
                ]}
                row={<UserTableRow />}
                renderAside={
                    <Permission validPermissions={[PermissionEnum.UsersCreate]}>
                        <Link href={route('users.create')} className="w-full sm:w-min">
                            <Button className="w-full">
                                <PlusIcon /> Crear usuario
                            </Button>
                        </Link>
                    </Permission>
                }
            />
        </div>
    );
}

UsersList.layout = (page) => <AppLayout children={page} breadcrumbs={breadcrumbs} />;

const UserTableRow = ({ data: user }) => {
    const isDeleted = !!user.deleted_at;

    return (
        <TableRow>
            <TableCell>
                <div className="flex items-center gap-2">
                    <Avatar>
                        <AvatarImage src={user.avatar} />
                    </Avatar>
                    <span>{user.name}</span>
                </div>
            </TableCell>
            <TableCell>{user.dni}</TableCell>
            <TableCell>{user.email}</TableCell>
            <TableCell>
                <div className="flex flex-wrap gap-1">
                    {user.roles?.map((role) => (
                        <RoleBadge key={role.name} role={role} />
                    ))}
                </div>
            </TableCell>
            <TableCell className="text-right !text-nowrap">
                <Permission validPermissions={[PermissionEnum.UsersUpdate]}>
                    <Link href={route('users.edit', user)} prefetch>
                        <Button size="sm" variant="ghost">
                            <PencilIcon />
                        </Button>
                    </Link>
                </Permission>
                {!isDeleted && (
                    <MoreActionsButton>
                        <Permission validPermissions={[PermissionEnum.UsersDelete]}>
                            <DropdownMenuItem asChild variant="destructive">
                                <Link method="delete" href={route('users.destroy', user)} only={['users', 'messages']}>
                                    <Trash2Icon className="mr-1" />
                                    Archivar
                                </Link>
                            </DropdownMenuItem>
                        </Permission>
                    </MoreActionsButton>
                )}
                {isDeleted && (
                    <MoreActionsButton>
                        <Permission validPermissions={[PermissionEnum.UsersRestore]}>
                            <DropdownMenuItem asChild>
                                <Link method="post" href={route('users.restore', user)} only={['users', 'messages']}>
                                    <Trash2Icon className="mr-1" />
                                    Restaurar
                                </Link>
                            </DropdownMenuItem>
                        </Permission>
                    </MoreActionsButton>
                )}
            </TableCell>
        </TableRow>
    );
};
