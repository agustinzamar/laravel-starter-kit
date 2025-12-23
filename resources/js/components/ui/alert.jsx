import { cva } from 'class-variance-authority';
import * as React from 'react';

import { cn } from '@/lib/utils';

const alertVariants = cva('relative w-full rounded-lg border px-4 py-3 text-sm grid has-[>svg]:grid-cols-[calc(var(--spacing)*4)_1fr] grid-cols-[0_1fr] has-[>svg]:gap-x-3 gap-y-0.5 items-start [&>svg]:size-4 [&>svg]:translate-y-0.5 [&>svg]:text-current', {
    variants: {
        variant: {
            default: 'bg-background text-foreground',
            destructive: 'border-red-500/30 bg-red-500/10 text-red-600 dark:border-red-500/30 dark:bg-red-500/20 dark:text-red-400 [&>svg]:text-red-600 dark:[&>svg]:text-red-400 *:data-[slot=alert-description]:text-red-600/80 dark:*:data-[slot=alert-description]:text-red-400/80',
            success: 'border-green-500/30 bg-green-500/10 text-green-600 dark:border-green-500/30 dark:bg-green-500/20 dark:text-green-400 [&>svg]:text-green-600 dark:[&>svg]:text-green-400',
            warning: 'border-yellow-500/30 bg-yellow-500/10 text-yellow-700 dark:border-yellow-500/30 dark:bg-yellow-500/20 dark:text-yellow-400 [&>svg]:text-yellow-700 dark:[&>svg]:text-yellow-400',
            info: 'border-blue-500/30 bg-blue-500/10 text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/20 dark:text-blue-400 [&>svg]:text-blue-700 dark:[&>svg]:text-blue-400'
        }
    },
    defaultVariants: {
        variant: 'default'
    }
});

function Alert({ className, variant, ...props }) {
    return (<div data-slot="alert" role="alert" className={cn(alertVariants({ variant }), className)} {...props} />);
}

function AlertTitle({ className, ...props }) {
    return (<div
        data-slot="alert-title"
        className={cn('col-start-2 line-clamp-1 min-h-4 font-medium tracking-tight', className)} {...props} />);
}

function AlertDescription({ className, ...props }) {
    return (<div
        data-slot="alert-description"
        className={cn('text-muted-foreground col-start-2 grid justify-items-start gap-1 text-sm [&_p]:leading-relaxed', className)} {...props} />);
}

export { Alert, AlertTitle, AlertDescription };

