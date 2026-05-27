import { useRestaurant, TABLE_STATUS } from '../context/RestaurantContext';
import { Users } from 'lucide-react';

const statusColors = {
  [TABLE_STATUS.FREE]: 'bg-green-600 hover:bg-green-500',
  [TABLE_STATUS.OCCUPIED]: 'bg-yellow-600 hover:bg-yellow-500',
  [TABLE_STATUS.READY_TO_BILL]: 'bg-blue-600 hover:bg-blue-500',
};

const statusTextColors = {
  [TABLE_STATUS.FREE]: 'text-green-300',
  [TABLE_STATUS.OCCUPIED]: 'text-yellow-300',
  [TABLE_STATUS.READY_TO_BILL]: 'text-blue-300',
};

export default function TableGrid({ onTableSelect, selectedTableId, showStatus }) {
  const { tables } = useRestaurant();

  return (
    <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-10 gap-3">
      {tables.map((table) => (
        <button
          key={table.id}
          onClick={() => onTableSelect(table)}
          className={`
            relative p-4 rounded-xl font-display text-lg font-semibold
            transition-all duration-200 transform
            ${statusColors[table.status]}
            ${selectedTableId === table.id ? 'ring-4 ring-white scale-105' : ''}
            ${table.status === TABLE_STATUS.FREE ? 'opacity-70' : 'opacity-100'}
            hover:scale-105 active:scale-95
          `}
        >
          <div className="flex flex-col items-center gap-1">
            <span className="text-2xl">{table.number}</span>
            {showStatus && (
              <div className={`text-xs ${statusTextColors[table.status]} flex items-center gap-1`}>
                {table.status !== TABLE_STATUS.FREE && <Users size={12} />}
                <span className="capitalize">
                  {table.status === TABLE_STATUS.FREE && 'Libre'}
                  {table.status === TABLE_STATUS.OCCUPIED && 'Ocupada'}
                  {table.status === TABLE_STATUS.READY_TO_BILL && 'Lista'}
                </span>
              </div>
            )}
          </div>
        </button>
      ))}
    </div>
  );
}
