import HeadingSmall from '@/components/heading-small.jsx';
import InputError from '@/components/input-error.jsx';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar.jsx';
import { Button } from '@/components/ui/button.jsx';
import { Card, CardContent } from '@/components/ui/card.jsx';
import { Input } from '@/components/ui/input.jsx';
import { Label } from '@/components/ui/label.jsx';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx';
import { PermissionEnum } from '@/enums/RoleEnum.js';
import { useInitials } from '@/hooks/use-initials.jsx';
import AppLayout from '@/layouts/app-layout.jsx';
import { Head, router, useForm } from '@inertiajs/react';

const breadcrumbs = [
    {
        title: 'Usuarios',
        href: route('users.index'),
    },
    {
        title: 'Perfil de Usuario',
    },
];

const roleOptions = [{ value: PermissionEnum.ADMIN, label: 'Administrador' }];

export default function UsersEdit({ user }) {
    const getInitials = useInitials();
    const form = useForm({
        name: user.name || '',
        dni: user.dni || '',
        email: user.email || '',
        role: user.roles?.[0]?.name || '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        form.put(route('users.update', user));
    };

    return (
        <div>
            <Head title="Modificar Usuario" />

            <div className="mb-4">
                <HeadingSmall title="Perfil de usuario" description="Modifica los datos del usuario en el formulario a continuación." />
            </div>

            <div className="w-full flex flex-col gap-2">
                <div className="max-w-md mx-auto mb-4">
                    <Avatar className="size-24 lg:size-32">
                        <AvatarImage src={user.avatar} alt={user.name} />
                        <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                    </Avatar>
                </div>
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
                                <div>
                                    <Label>Rol del usuario</Label>
                                    <Select value={form.data.role} onValueChange={(value) => form.setData('role', value)}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Selecciona un rol" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {roleOptions.map((role) => (
                                                <SelectItem key={role.value} value={role.value}>
                                                    {role.label}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <InputError message={form.errors.role} />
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
        </div>
    );
}

UsersEdit.layout = (page) => <AppLayout children={page} breadcrumbs={breadcrumbs} />;
