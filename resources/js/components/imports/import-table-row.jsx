import { Permission } from '@/components/auth/permission.jsx';
import { DeleteImportDialog } from '@/components/imports/delete-import-dialog';
import { ImportStatusBadge } from '@/components/imports/import-status-badge';
import { DropdownMenuItem } from '@/components/ui/dropdown-menu.jsx';
import { MoreActionsButton } from '@/components/ui/more-actions-button.jsx';
import { TableCell, TableRow } from '@/components/ui/table.jsx';
import { getImportTypeLabel } from '@/enums/ImportTypeEnum';
import { PermissionEnum } from '@/enums/PermissionEnum.js';
import { Link } from '@inertiajs/react';
import { format } from 'date-fns';

export function ImportTableRow({ data: importItem }) {
    const isProcessing = importItem.status === 'processing';

    return (
        <TableRow>
            <TableCell className="font-medium">
                <Link href={route('imports.show', importItem.id)} className="text-blue-600 hover:underline dark:text-blue-400">
                    {importItem.filename}
                </Link>
            </TableCell>
            <TableCell>{getImportTypeLabel(importItem.type)}</TableCell>
            <TableCell>
                <ImportStatusBadge status={importItem.status} />
            </TableCell>
            <TableCell>{importItem.total_rows}</TableCell>
            <TableCell className="text-green-600 dark:text-green-400">{importItem.successful_rows}</TableCell>
            <TableCell className="text-red-600 dark:text-red-400">{importItem.failed_rows}</TableCell>
            <TableCell className="text-sm text-gray-600 dark:text-gray-400">{format(importItem.imported_at, 'dd/MM/yyyy HH:mm')}</TableCell>
            <TableCell className="text-sm">{importItem.user.name}</TableCell>
            <TableCell className="text-right">
                {!isProcessing && (
                    <MoreActionsButton>
                        <Permission validPermissions={[PermissionEnum.ImportsDelete]}>
                            <DropdownMenuItem onSelect={(e) => e.preventDefault()} asChild>
                                <DeleteImportDialog importData={importItem} variant="ghost-destructive" />
                            </DropdownMenuItem>
                        </Permission>
                    </MoreActionsButton>
                )}
            </TableCell>
        </TableRow>
    );
}
