import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useInitials } from '@/hooks/use-initials';
import { router } from '@inertiajs/react';
import { Loader2, PencilIcon } from 'lucide-react';
import { useRef, useState } from 'react';

export default function AvatarUpload({ user, onSuccess, onError }) {
    const [preview, setPreview] = useState(null);
    const [isUploading, setIsUploading] = useState(false);
    const fileInputRef = useRef(null);
    const getInitials = useInitials();

    const validateFile = (file) => {
        const validTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/svg+xml', 'image/avif', 'image/webp'];
        const maxSize = 5 * 1024 * 1024; // 5MB

        if (!validTypes.includes(file.type)) {
            return 'El archivo debe ser una imagen (JPEG, PNG, JPG, SVG, AVIF o WEBP)';
        }

        if (file.size > maxSize) {
            return 'El archivo no debe superar los 5MB';
        }

        return null;
    };

    const handleFileSelect = (file) => {
        if (!file) {
            return;
        }

        const validationError = validateFile(file);
        if (validationError) {
            // Use the onError callback so global messages can handle showing errors
            if (onError) {
                onError({ avatar: validationError });
            }
            setPreview(null);
            return;
        }

        // Auto-upload immediately after selection
        setIsUploading(true);

        const formData = new FormData();
        formData.append('avatar', file);

        // Show preview
        const reader = new FileReader();
        reader.onloadend = () => {
            setPreview(reader.result);
        };
        reader.readAsDataURL(file);

        // Upload
        router.post(route('avatar.update', user), formData, {
            forceFormData: true,
            preserveScroll: true,
            preserveState: false,
            onStart: () => setIsUploading(true),
            onFinish: () => setIsUploading(false),
            onSuccess: () => {
                // Clear preview and input; global messages will show success
                setPreview(null);
                if (fileInputRef.current) {
                    fileInputRef.current.value = '';
                }

                if (onSuccess) {
                    onSuccess();
                }
            },
            onError: (errors) => {
                // Clear preview and input; delegate error display to global messages via callback
                setPreview(null);
                if (fileInputRef.current) {
                    fileInputRef.current.value = '';
                }
                if (onError) {
                    onError(errors);
                }
            },
        });
    };

    const handleInputChange = (e) => {
        const file = e.target.files?.[0];
        handleFileSelect(file);
    };

    const handleAvatarClick = () => {
        if (!isUploading) {
            fileInputRef.current?.click();
        }
    };

    return (
        <div className="flex flex-col items-center gap-4">
            <div className="relative group">
                {/* Hidden file input */}
                <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/jpg,image/svg+xml,image/avif,image/webp"
                    onChange={handleInputChange}
                    className="hidden"
                    aria-label="Seleccionar imagen"
                    disabled={isUploading}
                />

                {/* Avatar with click handler */}
                <button
                    type="button"
                    onClick={handleAvatarClick}
                    disabled={isUploading}
                    className="relative focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-full disabled:cursor-not-allowed"
                    aria-label="Cambiar foto de perfil"
                >
                    <Avatar className="size-32 ring-4 ring-background shadow-lg transition-all duration-300 group-hover:ring-primary/30">
                        <AvatarImage src={preview || user.avatar} alt={user.name} className="object-cover" />
                        <AvatarFallback className="text-2xl">{getInitials(user.name)}</AvatarFallback>
                    </Avatar>

                    {/* Overlay on hover */}
                    {!isUploading && (
                        <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                            <span className="text-white text-sm font-medium">Cambiar foto</span>
                        </div>
                    )}

                    {/* Loading overlay */}
                    {isUploading && (
                        <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/70">
                            <Loader2 className="size-8 text-white animate-spin" />
                        </div>
                    )}
                </button>

                {/* Edit icon badge - always visible in bottom-right corner */}
                {!isUploading && (
                    <button
                        type="button"
                        onClick={handleAvatarClick}
                        className="absolute bottom-0 right-0 flex items-center justify-center size-10 rounded-full bg-primary text-primary-foreground shadow-lg transition-all duration-300 hover:scale-110 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                        aria-label="Editar foto"
                    >
                        <PencilIcon className="size-4" />
                    </button>
                )}
            </div>

            {/* Helper text */}
            {!isUploading && (
                <p className="text-muted-foreground text-sm text-center max-w-xs">Haz clic en el avatar para cambiar tu foto de perfil</p>
            )}
        </div>
    );
}
