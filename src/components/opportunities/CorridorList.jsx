import { Edit, Trash2 } from 'lucide-react';

export default function CorridorList({ corridors, onEdit, onDelete }) {
  if (corridors.length === 0) {
    return (
      <div className="text-center py-12 text-[#a1a1aa]">
        No corridors created yet. Click "Add Corridor" to add the first one.
      </div>
    );
  }
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {corridors.map((corridor) => (
        <div key={corridor._id} className="card p-4 hover:shadow-lg transition-shadow">
          <div className="flex items-start justify-between mb-3">
            <h3 className="font-heading font-semibold text-[#e5e1e4]">
              {corridor.country}
            </h3>
            <span
              className={`px-2 py-1 rounded text-xs font-medium ${
                corridor.status === 'Active'
                  ? 'bg-green-500/20 text-green-400'
                  : corridor.status === 'Upcoming'
                  ? 'bg-yellow-500/20 text-yellow-400'
                  : 'bg-red-500/20 text-red-400'
              }`}
            >
              {corridor.status}
            </span>
          </div>
          <p className="text-xs text-[#a1a1aa] mb-2">
            Region: {corridor.region}
          </p>
          <p className="text-xs text-[#a1a1aa] mb-2 line-clamp-1">
            {corridor.description || 'No description'}
          </p>
          <div className="flex items-center gap-2 text-xs text-[#a1a1aa]">
            <span>Order: {corridor.order}</span>
            <span className={corridor.isActive ? 'text-green-400' : 'text-red-400'}>
              {corridor.isActive ? 'Active' : 'Hidden'}
            </span>
          </div>
          <div className="flex justify-end gap-2 mt-3">
            <button
              onClick={() => onEdit(corridor)}
              className="px-3 py-1.5 rounded-lg bg-[#27272A]/50 text-amber-400 hover:bg-[#27272A] transition-colors"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(corridor)}
              className="px-3 py-1.5 rounded-lg bg-[#27272A]/50 text-red-400 hover:bg-[#27272A] transition-colors"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}