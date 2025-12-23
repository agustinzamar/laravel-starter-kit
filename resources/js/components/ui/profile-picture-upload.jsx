import { Permission } from '@/components/auth/permission.jsx';
import InputError from '@/components/input-error.jsx';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar.jsx';
import { Button } from '@/components/ui/button.jsx';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog.jsx';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu.jsx';
import { LoadingSpinner } from '@/components/ui/loading-spinner.jsx';
import { RoleEnum } from '@/enums/RoleEnum.js';
import { useInitials } from '@/hooks/use-initials.jsx';
import { validateFileSize } from '@/lib/files.js';
import { cn } from '@/lib/utils';
import { useForm } from '@inertiajs/react';
import { CameraIcon, ImageIcon, ImageUpIcon } from 'lucide-react';
import * as React from 'react';
import { useCallback, useEffect, useRef, useState } from 'react';

export function ProfilePictureUpload({user}) {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const [previewUrl, setPreviewUrl] = useState(user.avatar || "");
  const fileInputRef = useRef(null);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const getInitials = useInitials()
  const [isLoadingCamera, setIsLoadingCamera] = useState(false);
  const form = useForm();
  const [hasPosted, setHasPosted] = useState(false);
  const [ error, setError ] = useState(null);

  useEffect(() => {
    if (form.data.avatar && !hasPosted) {
      form.post(route('avatar.update', user), {
        onSuccess: () => setHasPosted(true),
        onError: () => setPreviewUrl(user.avatar || ""), // Reset to original avatar on error
      });
    }
  }, [form.data.avatar, form.post, hasPosted, user]);

  // Handle file upload
  const handleFileChange = (e) => {
    setError(null); // Reset error state
    const file = e.target.files[0];

    if(!validateFileSize(file, 5)){
      setError("El archivo es demasiado grande. El tamaño máximo permitido es de 5 MB.");
      return;
    }

    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result);
        form.setData('avatar', file)
        setHasPosted(false)
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCameraClick = async () => {
    setIsCameraOpen(true);
    setIsLoadingCamera(true);

    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: {
          facingMode: 'user',
          aspectRatio: 1,
        },
      });

      const track = mediaStream.getVideoTracks()[0];
      const label = track.label.toLowerCase();

      videoRef.current.srcObject = mediaStream;
      streamRef.current = mediaStream;
      await videoRef.current.play();

      // Flip only if camera is likely front-facing
      if (label.includes('front') || label.includes('integrated') || label.includes('webcam') || label.includes('face')) {
        videoRef.current.style.transform = 'scaleX(-1)';
      } else {
        videoRef.current.style.transform = 'none';
      }
    } catch (error) {
      console.error("Error accessing camera:", error);
    } finally {
      setIsLoadingCamera(false);
    }
  };

  // Capture photo from camera
  const handleCaptureClick = () => {
    if (videoRef.current && isCameraOpen) {
      const canvas = document.createElement("canvas");
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);

      // Convert canvas to blob
      canvas.toBlob((blob) => {
        const url = URL.createObjectURL(blob);
        setPreviewUrl(url);
        form.setData('avatar', blob)
        setHasPosted(false)

        // Close camera
        closeCamera();
      }, "image/jpeg");
    }
  };

  // Close camera and release resources
  const closeCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setIsCameraOpen(false);
  }, []);

  // Clean up on unmount
  useEffect(() => {
    return () => {
      closeCamera();
    };
  }, [closeCamera]);

  return (
    <div className="w-full h-full flex justify-center items-center" >
      <Dialog open={isCameraOpen} onOpenChange={setIsCameraOpen}>
          <DialogContent className='max-w-max'>
            <DialogTitle>Cámara</DialogTitle>
            <div className={cn('w-full flex flex-col items-center justify-center gap-2 h-full',  {
              'hidden': !isCameraOpen
            })}>
              <div className={cn("relative rounded-full bg-slate-50 aspect-square overflow-hidden w-64 h-64 lg:w-80 lg:h-80")}>
                {isLoadingCamera && <LoadingSpinner/>}
                <video
                    ref={videoRef}
                    muted
                    className={cn("flip object-cover w-full h-full")}
                />
              </div>

              <div className="mt-4 lg:mt-6 w-full flex flex-col justify-between gap-4 max-w-sm mx-auto">
                <Button className='grow' onClick={handleCaptureClick} type="button">
                  Capturar Foto
                </Button>
                <Button className='grow' onClick={closeCamera} variant="outline" type="button">
                  Cancelar
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>


        {!isCameraOpen && (
            <div className="flex flex-col items-center justify-center gap-4 h-full w-min">
              <div className="relative">
                <Avatar className="h-24 w-24 lg:h-40 lg:w-40">
                  {previewUrl ? (
                      <AvatarImage src={previewUrl} alt="Profile picture"  className='object-cover'/>
                  ) : (
                      <AvatarFallback className='text-4xl'>
                        {getInitials(user.name)}
                      </AvatarFallback>
                  )}
                </Avatar>
                {/* ...existing code... */}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant='default' className='absolute bottom-0 right-0 rounded-full'><ImageUpIcon/></Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align='end'>
                      <DropdownMenuItem onClick={handleCameraClick}>
                        <CameraIcon/> Utilizar cámara
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => fileInputRef.current.click()}>
                        <ImageIcon/> Seleccionar desde galería
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </Permission>
              </div>
              <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
              />
            </div>
        )}

      <InputError message={error}/>
    </div>
  );
}
