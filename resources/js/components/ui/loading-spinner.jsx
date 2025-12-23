import { cn } from '@/lib/utils.js';

export const LoadingSpinner = ({className, size= 48}) => {
    return  (
        <div className="absolute inset-0 grid place-items-center h-full w-full bg-muted/50 dark:bg-gray-800/50 z-50">
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width={size}
                height={size}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={cn("animate-spin text-primary", className)}
            >
                <path d="M21 12a9 9 0 1 1-6.219-8.56" />
            </svg>
        </div>
    )
}