import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { isDate, parseISO } from 'date-fns';
import { useEffect, useState } from 'react';

export const DatePicker = ({ value, onValueChange }) => {
    const dateValue = value && isDate(value) ? value : parseISO(value || '');
    const [day, setDay] = useState(dateValue ? dateValue.getDate() : null);
    const [month, setMonth] = useState(dateValue ? dateValue.getMonth() + 1 : null);
    const [year, setYear] = useState(dateValue ? dateValue.getFullYear() : null);

    useEffect(() => {
        if (day !== null && month !== null && year !== null) {
            const date = new Date();
            date.setDate(day);
            date.setMonth(month - 1);
            date.setFullYear(year);
            onValueChange?.(date);
        }
    }, [day, month, year, onValueChange]);

    return (
        <div className="grid grid-cols-7 gap-2 [&_input[type=number]]:appearance-none [&_input[type=number]::-webkit-inner-spin-button]:appearance-none [&_input[type=number]::-webkit-outer-spin-button]:appearance-none">
            <div className="col-span-2">
                <Input
                    type="number"
                    className="w-full"
                    placeholder="Día"
                    onChange={(e) => setDay(parseInt(e.target.value) || null)}
                    value={day !== null ? day : ''}
                    min={1}
                    max={31}
                />
            </div>
            <div className="col-span-3">
                <Select value={month !== null ? month.toString() : undefined} onValueChange={(value) => setMonth(parseInt(value))}>
                    <SelectTrigger>
                        <SelectValue placeholder="Mes" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="1">Enero</SelectItem>
                        <SelectItem value="2">Febrero</SelectItem>
                        <SelectItem value="3">Marzo</SelectItem>
                        <SelectItem value="4">Abril</SelectItem>
                        <SelectItem value="5">Mayo</SelectItem>
                        <SelectItem value="6">Junio</SelectItem>
                        <SelectItem value="7">Julio</SelectItem>
                        <SelectItem value="8">Agosto</SelectItem>
                        <SelectItem value="9">Septiembre</SelectItem>
                        <SelectItem value="10">Octubre</SelectItem>
                        <SelectItem value="11">Noviembre</SelectItem>
                        <SelectItem value="12">Diciembre</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="col-span-2">
                <Input
                    type="number"
                    className="w-full"
                    placeholder="Año"
                    onChange={(e) => setYear(parseInt(e.target.value) || null)}
                    value={year !== null ? year : ''}
                    min={1900}
                />
            </div>
        </div>
    );
};
