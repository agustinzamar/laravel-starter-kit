import { Button } from '@/components/ui/button.jsx';
import { Card } from '@/components/ui/card.jsx';
import { Checkbox } from '@/components/ui/checkbox.jsx';
import { Input } from '@/components/ui/input.jsx';
import { Label } from '@/components/ui/label.jsx';
import { cn } from '@/lib/utils';
import { router, useForm, usePage } from '@inertiajs/react';
import React from 'react';

export default function RoleForm({ initialValues = null, submitRoute, method = 'post', cancelHref = route('roles.index') }) {
    const { permissions } = usePage().props;
    const form = useForm({
        name: initialValues?.display_name ?? '',
        permissions: initialValues?.permissions ?? [],
    });

    function togglePermission(value) {
        const exists = form.data.permissions.includes(value);
        form.setData('permissions', exists ? form.data.permissions.filter((p) => p !== value) : [...form.data.permissions, value]);
    }

    function handleSubmit(e) {
        e.preventDefault();
        if (method.toLowerCase() === 'put') {
            form.put(submitRoute, { preserveScroll: true });
            return;
        }
        form.post(submitRoute, { preserveScroll: true });
    }

    return (
        <Card className="w-full p-6">
            <form onSubmit={handleSubmit} className="space-y-6 w-full">
                <div>
                    <Label required>Nombre</Label>
                    <Input
                        name="display_name"
                        value={form.data.name}
                        onChange={(e) => form.setData('name', e.target.value)}
                        aria-invalid={form.errors.name ? true : undefined}
                        aria-describedby={form.errors.name ? 'name-error' : undefined}
                    />
                    {form.errors.name && (
                        <p id="name-error" className="text-sm text-destructive mt-1">
                            {form.errors.name}
                        </p>
                    )}
                </div>

                <div>
                    <Label required>Permisos</Label>

                    <div className="mt-2">
                        {permissions.map((group) => (
                            <div key={group.name} className="mb-4">
                                <h4 className="text-sm font-medium">{group.display_name}</h4>
                                <p className="text-muted-foreground text-xs mb-2">Permisos relacionados con {group.display_name.toLowerCase()}.</p>
                                <div className="grid grid-cols-2 gap-2">
                                    {Array.isArray(group.permissions) &&
                                        group.permissions.map((p) => (
                                            <label key={p.value} className={cn('flex items-center gap-2')}>
                                                <Checkbox
                                                    checked={form.data.permissions.includes(p.value)}
                                                    onCheckedChange={() => togglePermission(p.value)}
                                                    value={p.value}
                                                    aria-label={p.display_name}
                                                />
                                                <span className="text-sm select-none">{p.display_name}</span>
                                            </label>
                                        ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    {form.errors.permissions && (
                        <p className="text-sm text-destructive mt-1">
                            {typeof form.errors.permissions === 'string' ? form.errors.permissions : null}
                        </p>
                    )}
                    {form.errors['permissions.0'] && <p className="text-sm text-destructive mt-1">{form.errors['permissions.0']}</p>}
                </div>

                <div className="mt-6 flex flex-col-reverse md:flex-row md:justify-end gap-4">
                    <Button type="button" variant="outline" className="grow md:grow-0 md:w-44" onClick={() => router.get(cancelHref)}>
                        Cancelar
                    </Button>
                    <Button type="submit" className="grow md:grow-0 md:w-44" disabled={form.processing}>
                        {method.toLowerCase() === 'put' ? 'Actualizar' : 'Crear'}
                    </Button>
                </div>
            </form>
        </Card>
    );
}
