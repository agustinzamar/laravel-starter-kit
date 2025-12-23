import AppLogoHorizontal from '@/components/app-logo-horizontal.jsx';
import AppLogo from '@/components/app-logo.jsx';
import Image from '@assets/login-side-image.jpg';
import { Link } from '@inertiajs/react';

export default function AuthSplitLayout({ children, title, description }) {
    return (
        <div className="relative grid h-dvh flex-col items-center justify-center px-8 sm:px-0 lg:max-w-none lg:grid-cols-2 lg:px-0">
            <div className="bg-muted relative hidden h-full flex-col p-10 text-white lg:flex dark:border-r">
                <div
                    className="absolute inset-0 bg-zinc-400"
                    style={{
                        backgroundImage: `url(${Image})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        backgroundRepeat: 'no-repeat',
                    }}
                />
                <Link href={route('home')} className="relative z-20 flex items-center text-lg font-medium">
                    <AppLogoHorizontal />
                </Link>
            </div>
            <div className="mx-auto flex h-full w-full lg:p-8">
                <div className="mx-auto flex w-full flex-col justify-center space-y-6 lg:max-w-lg">
                    <Link href={route('home')}>
                        <AppLogo className="mx-auto h-full w-44" />
                    </Link>
                    <div className="flex flex-col items-center gap-2 text-center">
                        <h1 className="text-xl font-medium uppercase lg:text-3xl">{title}</h1>
                        <p className="text-muted-foreground text-sm text-balance">{description}</p>
                    </div>
                    {children}
                </div>
            </div>
        </div>
    );
}
