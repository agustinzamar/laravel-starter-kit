import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert.jsx';
import { usePage } from '@inertiajs/react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircleIcon, CheckCircle2Icon } from 'lucide-react';
import { useEffect, useState } from 'react';

const MESSAGES_TIMEOUT = 5000;

export const Messages = () => {
    const { messages = {} } = usePage().props;
    const [visibleMessages, setVisibleMessages] = useState({
        success: !!messages.success,
        error: !!messages.error,
    });

    useEffect(() => {
        // Set initial visibility based on messages
        setVisibleMessages({
            success: !!messages.success,
            error: !!messages.error,
        });

        // Set timeout to hide messages after 5 seconds
        const timers = [];
        if (messages.success) {
            timers.push(
                setTimeout(() => {
                    setVisibleMessages((prev) => ({ ...prev, success: false }));
                }, MESSAGES_TIMEOUT),
            );
        }
        if (messages.error) {
            timers.push(
                setTimeout(() => {
                    setVisibleMessages((prev) => ({ ...prev, error: false }));
                }, MESSAGES_TIMEOUT),
            );
        }

        // Cleanup timers on component unmount or message change
        return () => timers.forEach(clearTimeout);
    }, [messages]);

    return (
        <AnimatePresence>
            {visibleMessages.success && messages.success && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                >
                    <div className="px-4 pt-4">
                        <Alert variant="success">
                            <CheckCircle2Icon className="h-4 w-4" />
                            <AlertTitle>Operación exitosa</AlertTitle>
                            <AlertDescription>{messages.success}</AlertDescription>
                        </Alert>
                    </div>
                </motion.div>
            )}
            {visibleMessages.error && messages.error && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                >
                    <div className="px-4 pt-4">
                        <Alert variant="destructive">
                            <AlertCircleIcon className="h-4 w-4" />
                            <AlertTitle>Error</AlertTitle>
                            <AlertDescription>{messages.error}</AlertDescription>
                        </Alert>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
