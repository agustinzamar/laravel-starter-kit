import { Button } from '@/components/ui/button';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { router } from '@inertiajs/react';
import { Trash2 } from 'lucide-react';
import { useState } from 'react';

export function DeleteImportDialog({ importData, variant = 'destructive', size = 'default', iconOnly = false }) {
    const [isDeleting, setIsDeleting] = useState(false);

    const handleDelete = () => {
        setIsDeleting(true);
        router.delete(route('imports.destroy', importData.id), {
            onFinish: () => setIsDeleting(false),
        });
    };

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant={variant} size={size}>
                    <Trash2 className={iconOnly ? 'h-4 w-4' : 'mr-2 h-4 w-4'} />
                    {!iconOnly && 'Eliminar'}
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogTitle>¿Estás seguro de eliminar esta importación?</DialogTitle>
                <DialogDescription>
                    Esta acción eliminará permanentemente la importación <strong>{importData.filename}</strong> y todos los registros de pesaje
                    asociados. Esta acción no se puede deshacer.
                </DialogDescription>
                <DialogFooter className="gap-2">
                    <DialogClose asChild>
                        <Button variant="secondary">Cancelar</Button>
                    </DialogClose>
                    <Button variant="destructive" onClick={handleDelete} disabled={isDeleting}>
                        {isDeleting ? 'Eliminando...' : 'Eliminar importación'}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
