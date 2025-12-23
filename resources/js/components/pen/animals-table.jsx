import { Datatable } from '@/components/ui/datatable/datatable.jsx';
import { TableCell, TableRow } from '@/components/ui/table.jsx';

export default function AnimalsTable({ animals }) {
    return (
        <Datatable
            paginator={animals}
            resourceName="animals"
            row={<AnimalsRow />}
            columns={[
                { id: 'tag_number', label: 'Número deetiqueta' },
                { id: 'electronic_id', label: 'ID Electrónico' },
                { id: 'client_name', label: 'Cliente' },
                { id: 'separation_group', label: 'Grupo de separación' },
                { id: 'current_weight', label: 'Peso actual (kg)' },
            ]}
        />
    );
}

const AnimalsRow = ({ data: animal }) => {
    return (
        <TableRow key={animal.id}>
            <TableCell>{animal.tag_number}</TableCell>
            <TableCell>{animal.electronic_id}</TableCell>
            <TableCell>{animal.client?.name}</TableCell>
            <TableCell>{animal.separation_group}</TableCell>
            <TableCell>{animal.current_weight?.toFixed(1)}</TableCell>
        </TableRow>
    );
};
