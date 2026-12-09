import { Plus, Save, X, Upload } from 'lucide-react';

export default function CorridorFormModal({
  show,
  editingCorridor,
  corridorForm,
  setCorridorForm,
  saving,
  onSubmit,
  onClose,
}) {
  if (!show) return null;

  return (
    <div
      className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="card w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-heading font-semibold text-[#e5e1e4]">
            {editingCorridor ? 'Edit Corridor' : 'Add Corridor'}
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-[#27272A]/50 hover:bg-[#27272A] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#a1a1aa] mb-2">
                Country
              </label>
              <input
                type="text"
                value={corridorForm.country}
                onChange={(e) =>
                  setCorridorForm({ ...corridorForm, country: e.target.value })
                }
                className="w-full px-3 py-2 rounded-xl bg-[#131315] border border-[#27272A] text-[#e5e1e4] text-sm"
                placeholder="Saudi Arabia"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#a1a1aa] mb-2">
                Region
              </label>
              <select
                value={corridorForm.region}
                onChange={(e) =>
                  setCorridorForm({ ...corridorForm, region: e.target.value })
                }
                className="w-full px-3 py-2 rounded-xl bg-[#131315] border border-[#27272A] text-[#e5e1e4] text-sm"
                required
              >
                <option value="Middle East">Middle East</option>
                <option value="Southeast Asia">Southeast Asia</option>
                <option value="Europe">Europe</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#a1a1aa] mb-2">
                Status
              </label>
              <select
                value={corridorForm.status}
                onChange={(e) =>
                  setCorridorForm({ ...corridorForm, status: e.target.value })
                }
                className="w-full px-3 py-2 rounded-xl bg-[#131315] border border-[#27272A] text-[#e5e1e4] text-sm"
              >
                <option value="Active">Active</option>
                <option value="Upcoming">Upcoming</option>
                <option value="Paused">Paused</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#a1a1aa] mb-2">
                Display Order
              </label>
              <input
                type="number"
                value={corridorForm.order}
                onChange={(e) =>
                  setCorridorForm({
                    ...corridorForm,
                    order: Number(e.target.value),
                  })
                }
                className="w-full px-3 py-2 rounded-xl bg-[#131315] border border-[#27272A] text-[#e5e1e4] text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#a1a1aa] mb-2">
              Flag Image
            </label>
            <div className="relative">
              <div
                className="relative h-32 w-full max-w-[380px] mx-auto md:mx-0 rounded-xl overflow-hidden border border-[#27272A] flex items-center justify-center cursor-pointer hover:border-amber-500/50 transition-colors"
                onClick={() =>
                  document.getElementById('corridor-flag-input')?.click()
                }
              >
                {corridorForm.flagPreview ? (
                  <img
                    src={corridorForm.flagPreview}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-center text-[#a1a1aa]">
                    <Upload className="w-8 h-8 mx-auto mb-2 text-amber-400" />
                    <p className="text-xs">Click to upload corridor flag</p>
                  </div>
                )}
              </div>
              <input
                id="corridor-flag-input"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onload = () => {
                      setCorridorForm({
                        ...corridorForm,
                        flagPreview: reader.result,
                        flagFile: file,
                      });
                    };
                    reader.readAsDataURL(file);
                  }
                }}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#a1a1aa] mb-2 flex items-center justify-between">
              Sectors/Trades
              <button
                type="button"
                onClick={() =>
                  setCorridorForm({
                    ...corridorForm,
                    sectors: [...corridorForm.sectors, ''],
                  })
                }
                className="text-xs text-amber-400 hover:text-amber-300"
              >
                + Add Sector
              </button>
            </label>
            <div className="space-y-2">
              {corridorForm.sectors.map((s, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2"
                >
                  <input
                    type="text"
                    value={s}
                    onChange={(e) => {
                      const a = [...corridorForm.sectors];
                      a[i] = e.target.value;
                      setCorridorForm({ ...corridorForm, sectors: a });
                    }}
                    className="flex-1 px-3 py-2 rounded-xl bg-[#131315] border border-[#27272A] text-[#e5e1e4] text-sm"
                    placeholder="Construction"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const a = [...corridorForm.sectors];
                      a.splice(i, 1);
                      setCorridorForm({ ...corridorForm, sectors: a });
                    }}
                    className="p-1.5 rounded-lg bg-[#27272A]/50 text-red-400 hover:bg-[#27272A] transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#a1a1aa] mb-2">
              Description
            </label>
            <textarea
              value={corridorForm.description}
              onChange={(e) =>
                setCorridorForm({
                  ...corridorForm,
                  description: e.target.value,
                })
              }
              className="w-full px-3 py-2 rounded-xl bg-[#131315] border border-[#27272A] text-[#e5e1e4] text-sm resize-none"
              placeholder="Brief description of the corridor..."
              rows={3}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#a1a1aa] mb-2">
                Processing Time
              </label>
              <input
                type="text"
                value={corridorForm.processingTime}
                onChange={(e) =>
                  setCorridorForm({
                    ...corridorForm,
                    processingTime: e.target.value,
                  })
                }
                className="w-full px-3 py-2 rounded-xl bg-[#131315] border border-[#27272A] text-[#e5e1e4] text-sm"
                placeholder="18-24 days"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#a1a1aa] mb-2">
                Visa Type
              </label>
              <input
                type="text"
                value={corridorForm.visaType}
                onChange={(e) =>
                  setCorridorForm({
                    ...corridorForm,
                    visaType: e.target.value,
                  })
                }
                className="w-full px-3 py-2 rounded-xl bg-[#131315] border border-[#27272A] text-[#e5e1e4] text-sm"
                placeholder="Work Visa"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#a1a1aa] mb-2">
                Active
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={corridorForm.isActive}
                  onChange={(e) =>
                    setCorridorForm({
                      ...corridorForm,
                      isActive: e.target.checked,
                    })
                  }
                  className="w-4 h-4 rounded border-[#27272A] text-amber-500 focus:ring-amber-500"
                />
                <span className="text-sm text-[#a1a1aa]">Active</span>
              </label>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-[#27272A]/50 text-[#a1a1aa] hover:bg-[#27272A] transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="flex items-center gap-2 px-6 py-2 rounded-xl bg-amber-500 text-black font-medium hover:bg-amber-600 transition-colors"
            >
              <Save className="w-4 h-4" />
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}