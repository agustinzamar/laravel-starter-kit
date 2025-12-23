import AppLogoHorizontal from '@/components/app-logo-horizontal.jsx';
import { Messages } from '@/components/messages.jsx';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Link } from '@inertiajs/react';

export default function AuthCardLayout({ children, title, description }) {
    return (
        <div className="bg-primary/5 flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
            <div className="flex w-full max-w-lg flex-col gap-6">
                <Link href={route('dashboard')} className="flex items-center gap-2 self-center font-medium">
                    <AppLogoHorizontal />
                </Link>

                <Messages />
                <Card className="rounded-xl">
                    <CardHeader className="px-10 pb-0 text-center md:text-left">
                        <CardTitle className="text-xl">{title}</CardTitle>
                        <CardDescription>{description}</CardDescription>
                    </CardHeader>
                    <CardContent className="px-10">{children}</CardContent>
                </Card>
            </div>
        </div>
    );
}
