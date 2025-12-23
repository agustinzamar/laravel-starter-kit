import { Button } from '@/components/ui/button.jsx';
import { Progress } from '@/components/ui/progress';
import { ImportStatusEnum } from '@/enums/ImportStatusEnum';
import { CheckCircle2, Clock, XCircle } from 'lucide-react';

export function ImportProgress({ importData }) {
    const { total_rows, processed_rows, successful_rows, failed_rows, status } = importData;

    const percentage = total_rows > 0 ? Math.round((processed_rows / total_rows) * 100) : 0;
    const isProcessing = status === ImportStatusEnum.Processing || status === ImportStatusEnum.Pending;

    return (
        <div className="space-y-4">
            {/* Progress Bar */}
            <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-700 dark:text-gray-300">
                        {processed_rows} / {total_rows} filas procesadas
                    </span>
                    <span className="font-semibold text-gray-900 dark:text-gray-100">{percentage}%</span>
                </div>
                <Progress value={percentage} className="h-3" />
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
                <div className="flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 p-3 dark:border-gray-700 dark:bg-gray-800">
                    <Clock className="h-5 w-5 text-gray-500" />
                    <div>
                        <div className="text-xs text-gray-600 dark:text-gray-400">Total</div>
                        <div className="text-lg font-semibold text-gray-900 dark:text-gray-100">{total_rows}</div>
                    </div>
                </div>

                <div className="flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 p-3 dark:border-green-700 dark:bg-green-900/20">
                    <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400" />
                    <div>
                        <div className="text-xs text-green-700 dark:text-green-300">Exitosas</div>
                        <div className="text-lg font-semibold text-green-900 dark:text-green-100">{successful_rows}</div>
                    </div>
                </div>

                <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-3 dark:border-red-700 dark:bg-red-900/20">
                    <XCircle className="h-5 w-5 text-red-600 dark:text-red-400" />
                    <div>
                        <div className="text-xs text-red-700 dark:text-red-300">Fallidas</div>
                        <div className="text-lg font-semibold text-red-900 dark:text-red-100">{failed_rows}</div>
                    </div>
                </div>
            </div>

            {/* Processing indicator */}
            {isProcessing && (
                <div className="flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400">
                    <div className="h-2 w-2 animate-pulse rounded-full bg-blue-600 dark:bg-blue-400" />
                    <span>Procesando en segundo plano...</span>
                </div>
            )}

            {importData.file_available && (
                <Button asChild variant="ghost">
                    <a href={route('imports.download', importData.id)} target="_blank" rel="noopener noreferrer" className="flex items-center">
                        Descargar archivo original
                    </a>
                </Button>
            )}
        </div>
    );
}
