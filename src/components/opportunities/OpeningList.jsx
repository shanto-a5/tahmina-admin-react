import { Edit, Trash2 } from 'lucide-react';

export default function OpeningList({ openings, onEdit, onDelete }) {
  if (openings.length === 0) {
    return (
      <div className="text-center py-12 text-[#a1a1aa]">
        No openings created yet. Click "Add Opening" to add the first one.
      </div>
    );
  }
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {openings.map((opening) => (
        <div
          key={opening._id}
          className="card p-4 hover:shadow-lg transition-shadow"
        >
          <div className="flex items-start justify-between mb-3">
            <h3 className="font-heading font-semibold text-[#e5e1e4]">
              {opening.jobTitle}
            </h3>
            <span
              className={`px-2 py-1 rounded text-xs font-medium ${
                opening.status === 'Active'
                  ? 'bg-green-500/20 text-green-400'
                  : opening.status === 'Draft'
                  ? 'bg-yellow-500/20 text-yellow-400'
                  : opening.status === 'Filled'
                  ? 'bg-blue-500/20 text-blue-400'
                  : 'bg-red-500/20 text-red-400'
              }`}
            >
              {opening.status}
            </span>
          </div>
          <p className="text-xs text-[#a1a1aa] mb-2">
            {opening.country} · {opening.region}
          </p>
          <p className="text-xs text-[#a1a1aa] mb-2">{opening.sector}</p>
          <div className="flex items-center gap-4 text-xs text-[#a1a1aa] mb-2">
            <span>{opening.vacancies} vacancies</span>
            <span className="text-amber-400 font-medium">
              {opening.salaryRange}
            </span>
          </div>
          {opening.urgencyBadge && (
            <span className="inline-block px-2 py-0.5 rounded text-xs font-medium bg-red-500/20 text-red-400 mb-2">
              {opening.urgencyBadge}
            </span>
          )}
          <div className="flex justify-end gap-2 mt-3">
            <button
              onClick={() => onEdit(opening)}
              className="px-3 py-1.5 rounded-lg bg-[#27272A]/50 text-amber-400 hover:bg-[#27272A] transition-colors"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(opening)}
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