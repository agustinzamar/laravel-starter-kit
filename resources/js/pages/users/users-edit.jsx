import { Permission } from '@/components/auth/permission.jsx';
import AvatarUpload from '@/components/avatar-upload';
import HeadingSmall from '@/components/heading-small.jsx';
import InputError from '@/components/input-error.jsx';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar.jsx';
import { Button } from '@/components/ui/button.jsx';
import { Card, CardContent } from '@/components/ui/card.jsx';
import { Checkbox } from '@/components/ui/checkbox.jsx';
import { Input } from '@/components/ui/input.jsx';
import { Label } from '@/components/ui/label.jsx';
import { PermissionEnum } from '@/enums/PermissionEnum.js';
import { useInitials } from '@/hooks/use-initials.jsx';
import AppLayout from '@/layouts/app-layout.jsx';
import SecurityLayout from '@/layouts/security-layout.jsx';
import { Head, router, useForm } from '@inertiajs/react';

const breadcrumbs = [
    {
        title: 'Usuarios',
        href: route('users.index'),
    },
    {
        title: 'Modificar Usuario',
    },
];

export default function UsersEdit({ user, roles = [] }) {
    const form = useForm({
        name: user.name || '',
        dni: user.dni || '',
        email: user.email || '',
        roles: user.roles?.map((r) => r.name) || [],
    });
    const getInitials = useInitials();

    const toggleRole = (roleName) => {
        const currentRoles = form.data.roles;
        if (currentRoles.includes(roleName)) {
            form.setData(
                'roles',
                currentRoles.filter((r) => r !== roleName),
            );
        } else {
            form.setData('roles', [...currentRoles, roleName]);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        form.put(route('users.update', user));
    };

    return (
        <SecurityLayout>
            <Head title="Modificar Usuario" />

            <div className="mb-4">
                <HeadingSmall title="Modificar usuario" description="Modifica los datos del usuario en el formulario a continuación." />
            </div>

            <div className="w-full flex flex-col gap-2">
                <Permission
                    validPermissions={[PermissionEnum.UsersUpdate]}
                    fallback={
                        <Avatar>
                            <AvatarImage src={user.avatar} alt={user.name} />
                            <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                        </Avatar>
                    }
                >
                    <AvatarUpload user={user} />
                </Permission>

                <form onSubmit={handleSubmit} className="w-full">
                    <Card>
                        <CardContent>
                            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                                <div>
                                    <Label required>Nombre completo</Label>
                                    <Input
                                        required
                                        value={form.data.name}
                                        onChange={(e) => form.setData('name', e.target.value)}
                                        placeholder="Nombre completo del usuario"
                                    />
                                    <InputError message={form.errors.name} />
                                </div>
                                <div>
                                    <Label required>DNI</Label>
                                    <Input
                                        required
                                        value={form.data.dni}
                                        onChange={(e) => form.setData('dni', e.target.value)}
                                        placeholder="Documento Nacional de Identidad"
                                    />
                                    <InputError message={form.errors.dni} />
                                </div>
                                <div>
                                    <Label required>Correo electrónico</Label>
                                    <Input
                                        required
                                        type="email"
                                        value={form.data.email}
                                        onChange={(e) => form.setData('email', e.target.value)}
                                        placeholder="Correo electrónico del usuario"
                                    />
                                    <InputError message={form.errors.email} />
                                </div>
                                <div className="md:col-span-3">
                                    <Label required>Roles del usuario</Label>
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 mt-2">
                                        {roles.map((role) => (
                                            <label key={role.name} className="flex items-center gap-2 cursor-pointer">
                                                <Checkbox
                                                    checked={form.data.roles.includes(role.name)}
                                                    onCheckedChange={() => toggleRole(role.name)}
                                                    value={role.name}
                                                    aria-label={role.display_name}
                                                />
                                                <span className="text-sm select-none">{role.display_name}</span>
                                            </label>
                                        ))}
                                    </div>
                                    <InputError message={form.errors.roles} />
                                    {form.errors['roles.0'] && <p className="text-sm text-destructive mt-1">{form.errors['roles.0']}</p>}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <div className="mt-6 flex flex-col-reverse md:flex-row md:justify-end gap-4">
                        <Button type="button" variant="outline" className="grow md:grow-0" onClick={() => router.get(route('users.index'))}>
                            Cancelar
                        </Button>
                        <Button type="submit" className="grow md:grow-0" disabled={form.processing}>
                            {form.processing ? 'Guardando...' : 'Guardar Cambios'}
                        </Button>
                    </div>
                </form>
            </div>
        </SecurityLayout>
    );
}

UsersEdit.layout = (page) => <AppLayout children={page} breadcrumbs={breadcrumbs} />;
