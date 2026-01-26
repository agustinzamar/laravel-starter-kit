import HeadingSmall from '@/components/heading-small.jsx';
import InputError from '@/components/input-error.jsx';
import { Button } from '@/components/ui/button.jsx';
import { Card, CardContent } from '@/components/ui/card.jsx';
import { Input } from '@/components/ui/input.jsx';
import { Label } from '@/components/ui/label.jsx';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx';
import { PermissionEnum } from '@/enums/RoleEnum.js';
import AppLayout from '@/layouts/app-layout.jsx';
import { Head, router, useForm } from '@inertiajs/react';

const breadcrumbs = [
    {
        title: 'Usuarios',
        href: route('users.index'),
    },
    {
        title: 'Crear usuario',
        href: route('users.create'),
    },
];

const roleOptions = [{ value: PermissionEnum.ADMIN, label: 'Administrador' }];

export default function UsersCreate() {
    const form = useForm({
        name: '',
        dni: '',
        email: '',
        role: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        form.post(route('users.store'));
    };

    return (
        <div>
            <Head title="Crear usuario" />

            <div className="mb-4">
                <HeadingSmall title="Crear usuario" description="Completa el formulario para crear un nuevo usuario en el sistema." />
            </div>

            <form onSubmit={handleSubmit}>
                <Card>
                    <CardContent>
                        <div className="grid gap-4 md:grid-cols-2">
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
                                <Label required>DNI</Label>
                                <Input
                                    required
                                    value={form.data.dni}
                                    onChange={(e) => form.setData('dni', e.target.value)}
                                    placeholder="Documento Nacional de Identidad"
                                />
                                <InputError message={form.errors.dni} />
                                <small className="text-muted-foreground mt-1">El DNI será utilizado como contraseña inicial del usuario.</small>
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
                        {form.processing ? 'Creando...' : 'Crear usuario'}
                    </Button>
                </div>
            </form>
        </div>
    );
}

UsersCreate.layout = (page) => <AppLayout children={page} breadcrumbs={breadcrumbs} />;
