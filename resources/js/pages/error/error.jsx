import AppLayout from '@/layouts/app-layout.jsx';

export default function ErrorPage({ status }) {
    const title = {
        503: 'Servicio no disponible',
        500: 'Error del servidor',
        404: 'Página no encontrada',
        403: 'Prohibido',
    }[status];

    const description = {
        503: 'Lo sentimos, estamos realizando mantenimiento. Por favor, vuelve a intentarlo mas tarde.',
        500: 'Ups, algo falló en nuestros servidores. Por favor, vuelve a intentarlo mas tarde.',
        404: 'Lo sentimos, la página que buscas no se pudo encontrar.',
        403: 'Lo sentimos, no tienes permiso para acceder a esta página.',
    }[status];

    return (
        <div className="w-full flex flex-col gap-2 items-center justify-center h-full">
            <span className="text-4xl md:text-6xl lg:text-9xl font-bold tabular-nums font-mono text-primary">{status}</span>
            <h2 className="text-2xl lg:text-4xl text-primary text-center font-medium">{title}</h2>
            <p className="text-xl lg:text-2xl max-w-xl text-center text-muted-foreground">{description}</p>
        </div>
    );
}

ErrorPage.layout = (page) => <AppLayout children={page} title="Error" />;
