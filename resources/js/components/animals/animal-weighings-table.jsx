import { Datatable } from '@/components/ui/datatable/datatable.jsx';
import { TableCell, TableRow } from '@/components/ui/table.jsx';
import { formatDate } from 'date-fns';

export const AnimalWeighingsTable = ({ weighings }) => {
    return (
        <Datatable
            paginator={weighings}
            resourceName="weighings"
            columns={[
                { id: 'date', label: 'Fecha' },
                { id: 'weight', label: 'Peso (kg)' },
                { id: 'average_daily_gain', label: 'Ganancia diaria promedio (kg)' },
                { id: 'overall_daily_gain', label: 'Ganancia diaria total (kg)' },
            ]}
            row={<AnimalWeighingRow />}
        />
    );
};

const AnimalWeighingRow = ({ data: weighing }) => {
    return (
        <TableRow key={weighing.id}>
            <TableCell>{formatDate(weighing.weighed_at, 'dd/MM/yyyy HH:mm')}</TableCell>
            <TableCell>{weighing.weight} kg</TableCell>
            <TableCell>{weighing.average_daily_gain ? Number(weighing.average_daily_gain).toFixed(2) : 'N/A'}</TableCell>
            <TableCell>{weighing.overall_daily_gain ? Number(weighing.overall_daily_gain).toFixed(2) : 'N/A'}</TableCell>
        </TableRow>
    );
};
