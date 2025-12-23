import { Button } from '@/components/ui/button.jsx';
import { Card } from '@/components/ui/card.jsx';
import { Checkbox } from '@/components/ui/checkbox.jsx';
import { Input } from '@/components/ui/input.jsx';
import { Label } from '@/components/ui/label.jsx';
import { PermissionEnum } from '@/enums/PermissionEnum'; // use the project's PermissionEnum
import { PermissionLabels } from '@/enums/PermissionLabels'; // explicit Spanish labels per permission
import { cn } from '@/lib/utils';
import { router, useForm } from '@inertiajs/react';
import React from 'react';

// Keep only the minimal spanish entity label function used for group titles
function spanishEntityLabel(entity) {
    if (!entity) return '';
    const map = {
        users: 'Usuarios',
        roles: 'Roles',
        others: 'Otros',
    };
    // normalize separators
    const cleaned = entity.replace(/[_-]/g, ' ');
    return map[entity.toLowerCase()] ?? cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

// Minimal normalization: accept string or {name,label} and prefer PermissionLabels
function normalizePermission(p) {
    if (!p) return { name: '', label: '' };
    if (typeof p === 'string') {
        const name = p;
        const label = PermissionLabels[name] ?? name;
        return { name, label };
    }
    if (typeof p === 'object') {
        const name = p.name ?? '';
        const label = p.label ?? PermissionLabels[name] ?? name;
        return { name, label };
    }
    const name = String(p);
    return { name, label: PermissionLabels[name] ?? name };
}

export default function RoleForm({ initialValues = null, submitRoute, method = 'post', cancelHref = route('roles.index') }) {
    const form = useForm({
        name: initialValues?.name ?? '',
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

    // Group permissions by entity (prefix before first dot) using the project PERMISSION enum
    const sourcePermissions = Array.isArray(PermissionEnum) ? PermissionEnum : Object.values(PermissionEnum || {});
    const grouped = sourcePermissions.reduce((acc, p) => {
        const { name, label } = normalizePermission(p);
        const entity = (name || '').split('.')[0] || 'otros';
        if (!acc[entity]) acc[entity] = [];
        acc[entity].push({ name, label });
        return acc;
    }, {});

    return (
        <Card className="w-full p-6">
            <form onSubmit={handleSubmit} className="space-y-6 w-full">
                <div>
                    <Label required>Nombre</Label>
                    <Input
                        name="name"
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
                        {Object.keys(grouped).map((entity) => (
                            <div key={entity} className="mb-4">
                                <h4 className="text-sm font-medium">{spanishEntityLabel(entity)}</h4>
                                <p className="text-muted-foreground text-xs mb-2">
                                    Permisos relacionados con {spanishEntityLabel(entity).toLowerCase()}.
                                </p>
                                <div className="grid grid-cols-2 gap-2">
                                    {grouped[entity].map((p) => (
                                        <label key={p.name} className={cn('flex items-center gap-2')}>
                                            <Checkbox
                                                checked={form.data.permissions.includes(p.name)}
                                                onCheckedChange={() => togglePermission(p.name)}
                                                value={p.name}
                                                aria-label={p.label}
                                            />
                                            <span className="text-sm select-none">{p.label}</span>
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
