import { Badge } from '@/components/ui/badge.jsx';
import { PermissionEnum } from '@/enums/RoleEnum';
import { cn } from '@/lib/utils.js';
import * as React from 'react';

function getRoleColorClass(roleName) {
    switch (roleName) {
        case PermissionEnum.ADMIN:
            return 'bg-blue-100 text-blue-800 border-blue-200';
        default:
            return 'bg-gray-100 text-gray-800 border-gray-200';
    }
}

export default function RoleBadge({ role, className, ...props }) {
    const colorClass = getRoleColorClass(role.name);
    return (
        <Badge className={cn(className, colorClass)} variant="outline" {...props}>
            {role.display_name || role.name}
        </Badge>
    );
}
