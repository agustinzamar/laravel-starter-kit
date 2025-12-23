import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger } from '@/components/ui/drawer';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet.jsx';
import { useMediaQuery } from '@/hooks/use-media-query';
import * as React from 'react';


export function ResponsiveSheet({title, trigger, content, open, onOpenChange}) {
    const isDesktop = useMediaQuery("(min-width: 768px)")

    if (isDesktop) {
        return (
            <Sheet open={open} onOpenChange={onOpenChange} >
                <SheetTrigger asChild>
                    {trigger}
                </SheetTrigger>
                <SheetContent side='left' className="w-full sm:max-w-lg md:max-w-lg">
                    <SheetHeader>
                        <SheetTitle>{title}</SheetTitle>
                    </SheetHeader>
                    {content}
                </SheetContent>
            </Sheet>
        )
    }

    return (
        <Drawer open={open} onOpenChange={onOpenChange}>
            <DrawerTrigger asChild>
                {trigger}
            </DrawerTrigger>
            <DrawerContent>
                <DrawerHeader>
                    <DrawerTitle>{title}</DrawerTitle>
                </DrawerHeader>
                {content}
            </DrawerContent>
        </Drawer>
    )
}
