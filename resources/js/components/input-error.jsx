import { cn } from '@/lib/utils';

export default function InputError({ message, className = '', ...props }) {
    return message ? (
        <p {...props} className={cn('mt-2 text-sm text-red-600 dark:text-red-400', className)}>
            {message}
        </p>
    ) : null;
}
