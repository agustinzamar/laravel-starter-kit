import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatDate, formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';
import { Calendar } from 'lucide-react';

export function ImportInfoCard({ importData }) {
    const importDate = new Date(importData.imported_at);
    const completedDate = importData.completed_at ? new Date(importData.completed_at) : null;
    const lastUpdate = new Date(importData.updated_at);

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    Información
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
                <div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Importado por</div>
                    <div className="text-sm font-medium text-gray-900 dark:text-gray-100">{importData.user?.name}</div>
                </div>

                <div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Iniciada</div>
                    <div className="text-sm font-medium text-gray-900 dark:text-gray-100">{formatDate(importDate, 'dd/MM/yyyy HH:mm')}</div>
                </div>

                <div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Completada</div>
                    <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
                        {completedDate ? formatDate(completedDate, 'dd/MM/yyyy HH:mm') : ''}
                    </div>
                </div>

                <div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Última actualización</div>
                    <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
                        {formatDistanceToNow(lastUpdate, {
                            addSuffix: true,
                            locale: es,
                        })}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
