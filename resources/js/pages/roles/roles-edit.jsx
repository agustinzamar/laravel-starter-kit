import { Pagination } from '@/components/pagination.jsx';
import RoleForm from '@/components/roles/role-form.jsx';
import { Avatar, AvatarImage } from '@/components/ui/avatar.jsx';
import { Button } from '@/components/ui/button.jsx';
import { Card } from '@/components/ui/card.jsx';
import { Label } from '@/components/ui/label.jsx';
import { SearchSelect, SearchSelectItem } from '@/components/ui/search-select.jsx';
import { PermissionEnum } from '@/enums/PermissionEnum';
import AppLayout from '@/layouts/app-layout';
import SecurityLayout from '@/layouts/security-layout.jsx';
import { Head, Link, router } from '@inertiajs/react';
import React from 'react';

const breadcrumbs = [
    {
        title: 'Roles',
        href: route('roles.index'),
    },
    {
        title: 'Editar',
    },
];

export default function RolesEdit({ role, users, availableUsers }) {
    const initialValues = {
        name: role.name,
        permissions: role.permissions.map((p) => p.name),
    };

    const [selectedUser, setSelectedUser] = React.useState('');

    function handleSearchUser(searchValue) {
        router.reload({
            only: ['availableUsers'],
            data: { search: searchValue },
            preserveState: true,
        });
    }

    function assignUser(e) {
        e.preventDefault();
        if (!selectedUser) return;
        router.post(route('roles.users.attach', { role: role.id, user: selectedUser }), {}, { preserveScroll: true });
    }

    return (
        <SecurityLayout>
            <Head title="Editar rol" />
            <div className="mb-4">
                <h1 className="text-2xl font-bold">Editar Rol</h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <RoleForm
                        initialValues={initialValues}
                        permissions={Object.values(PermissionEnum)}
                        submitRoute={route('roles.update', role.id)}
                        method="put"
                    />
                </div>

                <aside className="lg:col-span-1">
                    <Card className="w-full p-4">
                        <h2 className="text-lg font-medium mb-3">Usuarios con este rol</h2>

                        <form onSubmit={assignUser} className="mb-4">
                            <Label>Asignar usuario</Label>
                            <div className="mt-2 flex gap-2">
                                <SearchSelect
                                    value={selectedUser}
                                    onValueChange={(val) => setSelectedUser(val)}
                                    onSearchValueChange={handleSearchUser}
                                >
                                    {availableUsers?.map((u) => (
                                        <SearchSelectItem value={u.id.toString()}>{u.name}</SearchSelectItem>
                                    ))}
                                </SearchSelect>

                                <Button type="submit" disabled={!selectedUser} variant="default" className="whitespace-nowrap">
                                    Asignar
                                </Button>
                            </div>
                        </form>

                        <div className="space-y-3">
                            {users?.length > 0 ? (
                                users.map((u) => (
                                    <div key={u.id} className="flex items-center justify-between gap-3 p-2 border rounded">
                                        <div className="flex items-center gap-3">
                                            <Avatar>
                                                <AvatarImage src={u.avatar} />
                                            </Avatar>
                                            <div>
                                                <div className="font-medium">{u.name}</div>
                                                <div className="text-sm text-muted-foreground">{u.email}</div>
                                            </div>
                                        </div>

                                        <div className="flex flex-col items-end gap-2">
                                            <Link
                                                as={Button}
                                                size="sm"
                                                variant="ghost-destructive"
                                                method="delete"
                                                href={route('roles.users.detach', { role: role.id, user: u.id })}
                                            >
                                                Remover
                                            </Link>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="text-sm text-muted-foreground text-center">No hay usuarios asignados a este rol.</div>
                            )}
                        </div>

                        <Pagination paginator={users} resourceName="users" />
                    </Card>
                </aside>
            </div>
        </SecurityLayout>
    );
}

RolesEdit.layout = (page) => <AppLayout children={page} breadcrumbs={breadcrumbs} />;
