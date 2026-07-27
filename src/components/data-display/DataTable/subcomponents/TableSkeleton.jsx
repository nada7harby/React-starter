import { Skeleton } from '@/components/ui/Skeleton';

export function TableSkeleton({ columnCount = 4, rowCount = 5 }) {
  return (
    <>
      {Array.from({ length: rowCount }).map((_, rowIdx) => (
        <tr key={rowIdx}>
          {Array.from({ length: columnCount }).map((_, colIdx) => (
            <td key={colIdx} className="data-table-cell">
              <Skeleton variant="text" />
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}
