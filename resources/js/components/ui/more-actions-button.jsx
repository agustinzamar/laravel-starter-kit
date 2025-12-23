import { Button } from '@/components/ui/button.jsx';
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from '@/components/ui/dropdown-menu.jsx';
import { MoreVerticalIcon } from 'lucide-react';
import * as React from 'react';

/**
 * MoreActionsButton component
 *
 * A button with a three dots icon that shows a dropdown menu when clicked.
 * Use it to display a list of actions in tables or other UI elements.
 *
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - The dropdown menu items
 * @param {string} [props.className] - Additional CSS classes
 * @param {Object} [props.buttonProps] - Props to pass to the Button component
 * @param {Object} [props.dropdownProps] - Props to pass to the DropdownMenu component
 * @param {Object} [props.contentProps] - Props to pass to the DropdownMenuContent component
 */
export function MoreActionsButton({
    children,
    className,
    buttonProps = {},
    dropdownProps = {},
    contentProps = {}
}) {
    return (
        <DropdownMenu {...dropdownProps}>
            <DropdownMenuTrigger asChild>
                <Button
                    variant="ghost"
                    size="icon"
                    className={className}
                    {...buttonProps}
                >
                    <MoreVerticalIcon className="size-4" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" {...contentProps}>
                {children}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}