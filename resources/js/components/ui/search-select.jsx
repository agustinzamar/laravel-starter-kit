import { Button } from '@/components/ui/button';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { Check, ChevronDown } from 'lucide-react';
import * as React from 'react';


const SearchSelectContext = React.createContext({
    searchValue: "",
})

export function SearchSelect({
                                 value,
                                 onValueChange,
                                 onSearchValueChange,
                                 placeholder = "Seleccionar...",
                                 searchPlaceholder = "Buscar...",
                                 children,
                                 disabled = false,
                                 className,
                             }) {
    const [open, setOpen] = React.useState(false)
    const [searchValue, setSearchValue] = React.useState("")

    const handleSearchChange = (newValue) => {
        setSearchValue(newValue)
        onSearchValueChange?.(newValue)
    }

    const handleSelect = (selectedValue) => {
        onValueChange?.(selectedValue)
        setOpen(false)
        setSearchValue("")
    }

    // Get the selected item's label
    const selectedLabel = React.useMemo(() => {
        if (!value || !children) return placeholder

        const childArray = React.Children.toArray(children)
        const selectedChild = childArray.find((child) => {
            return React.isValidElement(child) && child.props.value === value;

        })

        if (React.isValidElement(selectedChild)) {
            return selectedChild.props.children
        }

        return placeholder
    }, [value, children, placeholder])

    return (
        <SearchSelectContext.Provider
            value={{
                value,
                onValueChange: handleSelect,
                searchValue,
                onSearchValueChange: handleSearchChange,
            }}
        >
            <Popover open={open} onOpenChange={setOpen} modal={false}>
                <PopoverTrigger asChild>
                    <Button
                        variant="outline"
                        role="combobox"
                        aria-expanded={open}
                        disabled={disabled}
                        className={cn(
                            "w-full justify-between font-normal overflow-hidden min-w-0",
                            !value && "text-muted-foreground",
                            className,
                        )}
                    >
                        <span className="truncate flex-1 text-left max-w-sm">{selectedLabel}</span>
                        <ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0">
                    <Command shouldFilter={false}>
                        <div className="flex items-center border-b px-3">
                            <CommandInput
                                placeholder={searchPlaceholder}
                                value={searchValue}
                                onValueChange={handleSearchChange}
                                className="border-0 focus:ring-0"
                            />
                        </div>
                        <CommandList>
                            <CommandEmpty>No results found.</CommandEmpty>
                            <CommandGroup>{children}</CommandGroup>
                        </CommandList>
                    </Command>
                </PopoverContent>
            </Popover>
        </SearchSelectContext.Provider>
    )
}

export function SearchSelectItem({ value, children, disabled = false }) {
    const context = React.useContext(SearchSelectContext)

    return (
        <CommandItem
            value={value}
            onSelect={() => context.onValueChange?.(value)}
            onPointerDown={(e) => {
                e.stopPropagation()
            }}
            disabled={disabled}
            className="cursor-pointer"
        >
            <Check className={cn("mr-2 h-4 w-4", context.value === value ? "opacity-100" : "opacity-0")} />
            <span className="truncate">{children}</span>
        </CommandItem>
    )
}
