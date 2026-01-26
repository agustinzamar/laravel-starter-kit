import { Dialog, DialogContent } from '@/components/ui/dialog';

export default function Modal({ children, show = false, maxWidth = '2xl', closeable = true, onClose = null }) {
    const close = () => {
        if (closeable) {
            onClose();
        }
    };

    const maxWidthClass = {
        sm: 'sm:max-w-sm',
        md: 'sm:max-w-md',
        lg: 'sm:max-w-lg',
        xl: 'sm:max-w-xl',
        '2xl': 'sm:max-w-2xl',
    }[maxWidth];

    return (
        <Dialog open={show} onOpenChange={(open) => !open && close()}>
            <DialogContent className={`overflow-hidden bg-white dark:bg-gray-800 p-0 shadow-xl transition-all ${maxWidthClass}`}>
                {children}
            </DialogContent>
        </Dialog>
    );
}
