import AppLogoHorizontal from '@/components/app-logo-horizontal.jsx';
import AppLogo from '@/components/app-logo.jsx';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuItem, useSidebar } from '@/components/ui/sidebar';
import { useIsMobile } from '@/hooks/use-mobile.jsx';

export function AppSidebar() {
    const { open } = useSidebar();
    const isMobile = useIsMobile();

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu className="flex relative w-full">
                    <SidebarMenuItem className="mx-auto md:mx-0 max-w-80 md:max-w-full pt-4 md:pt-0">
                        {open || isMobile ? <AppLogoHorizontal /> : <AppLogo />}
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={[]} className="mt-auto" />
                <div className="hidden lg:block">
                    <NavUser />
                </div>
            </SidebarFooter>
        </Sidebar>
    );
}
