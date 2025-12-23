import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

export function ImportErrorDetail({ errors }) {
    const [isExpanded, setIsExpanded] = useState(false);

    if (!errors || errors.length === 0) {
        return null;
    }

    const displayedErrors = isExpanded ? errors : errors.slice(0, 5);
    const hasMore = errors.length > 5;

    return (
        <Card className="border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-900/10">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-red-900 dark:text-red-100">
                    <AlertCircle className="h-5 w-5" />
                    Errores encontrados ({errors.length})
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
                {displayedErrors.map((error, index) => (
                    <div key={index} className="rounded-md border border-red-300 bg-white p-3 text-sm dark:border-red-700 dark:bg-gray-900">
                        <div className="flex items-start gap-2">
                            <span className="font-semibold text-red-700 dark:text-red-300">{error.row}:</span>
                            <span className="text-gray-700 dark:text-gray-300">{error.error}</span>
                        </div>
                    </div>
                ))}

                {hasMore && (
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="w-full text-red-700 hover:text-red-800 dark:text-red-300 dark:hover:text-red-200"
                    >
                        {isExpanded ? (
                            <>
                                <ChevronUp className="mr-2 h-4 w-4" />
                                Mostrar menos
                            </>
                        ) : (
                            <>
                                <ChevronDown className="mr-2 h-4 w-4" />
                                Mostrar {errors.length - 5} errores más
                            </>
                        )}
                    </Button>
                )}
            </CardContent>
        </Card>
    );
}
