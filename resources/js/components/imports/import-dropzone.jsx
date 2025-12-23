import { Button } from '@/components/ui/button';
import { FileUp, X } from 'lucide-react';
import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';

export function ImportDropzone({ onFileSelect, selectedFile }) {
    const [file, setFile] = useState(selectedFile);

    const onDrop = useCallback(
        (acceptedFiles) => {
            if (acceptedFiles.length > 0) {
                const uploadedFile = acceptedFiles[0];
                setFile(uploadedFile);
                onFileSelect(uploadedFile);
            }
        },
        [onFileSelect],
    );

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: {
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
            'application/vnd.ms-excel': ['.xls'],
            'text/csv': ['.csv'],
        },
        maxFiles: 1,
        maxSize: 10485760, // 10MB
    });

    const removeFile = () => {
        setFile(null);
        onFileSelect(null);
    };

    return (
        <div>
            {!file ? (
                <div
                    {...getRootProps()}
                    className={`cursor-pointer rounded-lg border-2 border-dashed p-8 text-center transition-colors ${
                        isDragActive ? 'border-blue-500 bg-blue-50 dark:bg-blue-950' : 'border-gray-300 hover:border-gray-400 dark:border-gray-700'
                    }`}
                >
                    <input {...getInputProps()} />
                    <FileUp className="mx-auto mb-4 h-12 w-12 text-gray-400" />
                    {isDragActive ? (
                        <p className="text-sm text-gray-600 dark:text-gray-400">Suelta el archivo aquí...</p>
                    ) : (
                        <div>
                            <p className="mb-2 text-sm font-medium text-gray-900 dark:text-gray-100">Arrastra y suelta tu archivo Excel aquí</p>
                            <p className="text-xs text-gray-600 dark:text-gray-400">o haz clic para seleccionar</p>
                            <p className="mt-2 text-xs text-gray-500 dark:text-gray-500">Formatos aceptados: .xlsx, .xls, .csv (máximo 10MB)</p>
                        </div>
                    )}
                </div>
            ) : (
                <div className="flex items-center justify-between rounded-lg border border-gray-300 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-800">
                    <div className="flex items-center gap-3">
                        <div className="rounded-md bg-blue-100 p-2 dark:bg-blue-900">
                            <FileUp className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{file.name}</p>
                            <p className="text-xs text-gray-600 dark:text-gray-400">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                        </div>
                    </div>
                    <Button variant="ghost" size="sm" onClick={removeFile}>
                        <X className="h-4 w-4" />
                    </Button>
                </div>
            )}
        </div>
    );
}
