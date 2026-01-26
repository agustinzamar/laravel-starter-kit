import HeadingSmall from '@/components/heading-small.jsx';
import InputError from '@/components/input-error.jsx';
import { Button } from '@/components/ui/button.jsx';
import { Card, CardContent } from '@/components/ui/card.jsx';
import { Checkbox } from '@/components/ui/checkbox.jsx';
import { Input } from '@/components/ui/input.jsx';
import { Label } from '@/components/ui/label.jsx';
import AppLayout from '@/layouts/app-layout.jsx';
import SecurityLayout from '@/layouts/security-layout.jsx';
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

export default function UsersCreate({ roles = [] }) {
    const form = useForm({
        name: '',
        dni: '',
        email: '',
        roles: [],
    });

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
        form.post(route('users.store'));
    };

    return (
        <SecurityLayout>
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
                            <div className="md:col-span-2">
                                <Label required>Roles del usuario</Label>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2">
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
                        {form.processing ? 'Creando...' : 'Crear usuario'}
                    </Button>
                </div>
            </form>
        </SecurityLayout>
    );
}

UsersCreate.layout = (page) => <AppLayout children={page} breadcrumbs={breadcrumbs} />;
