import { AppSidebarLayout } from '@/layouts/app/app-sidebar-layout';

export default ({ children, breadcrumbs, ...props }) => {
    return (
        <AppSidebarLayout breadcrumbs={breadcrumbs} {...props}>
            {children}
        </AppSidebarLayout>
    );
};
