import { cn } from '@/lib/utils.js';
import { Link } from '@inertiajs/react';
import { motion, useMotionTemplate, useMotionValue } from 'motion/react';
import React, { cloneElement, useCallback, useEffect, useRef } from 'react';

export const DashboardQuickAction = ({ icon, title, description, href, gradientFrom, gradientTo }) => {
    const gradientSize = 100;
    const gradientColor = '#fff';
    const gradientOpacity = 0.2;

    const cardRef = useRef(null);
    const mouseX = useMotionValue(-gradientSize);
    const mouseY = useMotionValue(-gradientSize);

    const handleMouseMove = useCallback(
        (e) => {
            if (cardRef.current) {
                const { left, top } = cardRef.current.getBoundingClientRect();
                const clientX = e.clientX;
                const clientY = e.clientY;
                mouseX.set(clientX - left);
                mouseY.set(clientY - top);
            }
        },
        [mouseX, mouseY],
    );

    const handleMouseOut = useCallback(
        (e) => {
            if (!e.relatedTarget) {
                document.removeEventListener('mousemove', handleMouseMove);
                mouseX.set(-gradientSize);
                mouseY.set(-gradientSize);
            }
        },
        [handleMouseMove, mouseX, mouseY],
    );

    const handleMouseEnter = useCallback(() => {
        document.addEventListener('mousemove', handleMouseMove);
        mouseX.set(-gradientSize);
        mouseY.set(-gradientSize);
    }, [handleMouseMove, mouseX, mouseY]);

    useEffect(() => {
        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseout', handleMouseOut);
        document.addEventListener('mouseenter', handleMouseEnter);

        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseout', handleMouseOut);
            document.removeEventListener('mouseenter', handleMouseEnter);
        };
    }, [handleMouseEnter, handleMouseMove, handleMouseOut]);

    useEffect(() => {
        mouseX.set(-gradientSize);
        mouseY.set(-gradientSize);
    }, [mouseX, mouseY]);

    return (
        <Link
            ref={cardRef}
            href={href}
            prefetch
            className={cn('min-h-36 group flex flex-col items-center justify-center h-full w-full rounded-md relative overflow-hidden')}
        >
            <motion.div
                className="pointer-events-none absolute inset-0 rounded-[inherit] duration-300 group-hover:opacity-100"
                style={{
                    background: useMotionTemplate`
                      radial-gradient(${gradientSize}px circle at ${mouseX}px ${mouseY}px,
                      var(--border) 100%
                      )
                      `,
                }}
            />
            <div
                className="absolute inset-px rounded-[inherit]"
                style={{ background: `linear-gradient(to bottom right, ${gradientFrom}, ${gradientTo})` }}
            />
            <motion.div
                className="pointer-events-none absolute inset-px rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                    background: useMotionTemplate`
            radial-gradient(${gradientSize}px circle at ${mouseX}px ${mouseY}px, ${gradientColor}, transparent 100%)
          `,
                    opacity: gradientOpacity,
                }}
            />
            <div className="relative">
                <div className="grid place-items-center pointer-events-none px-2 py-4">
                    <div className="bg-white/10 h-10 w-10 rounded-full grid place-items-center text-white mb-2 relative z-10">
                        {cloneElement(icon, { size: 16 })}
                    </div>
                    <h2 className="text-white font-bold mb-1 text-sm relative z-10">{title}</h2>
                    <p className="text-white text-xs text-center relative z-10">{description}</p>
                </div>
            </div>
        </Link>
    );
};
