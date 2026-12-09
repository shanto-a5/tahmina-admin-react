import { Plus, Save, X, ImageIcon } from 'lucide-react';

export default function OpeningFormModal({
  show,
  editingOpening,
  openingForm,
  setOpeningForm,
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
        className="card w-full max-w-3xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-heading font-semibold text-[#e5e1e4] text-lg">
            {editingOpening ? 'Edit Opening' : 'New Opening'}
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
                Job Title
              </label>
              <input
                type="text"
                value={openingForm.jobTitle}
                onChange={(e) =>
                  setOpeningForm({
                    ...openingForm,
                    jobTitle: e.target.value,
                  })
                }
                className="w-full px-3 py-2 rounded-xl bg-[#131315] border border-[#27272A] text-[#e5e1e4] text-sm"
                placeholder="Event Title"
                maxLength={110}
                required
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#a1a1aa] mb-2">
                Country
              </label>
              <input
                type="text"
                value={openingForm.country}
                onChange={(e) =>
                  setOpeningForm({
                    ...openingForm,
                    country: e.target.value,
                  })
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
                value={openingForm.region}
                onChange={(e) =>
                  setOpeningForm({
                    ...openingForm,
                    region: e.target.value,
                  })
                }
                className="w-full px-3 py-2 rounded-xl bg-[#131315] border border-[#27272A] text-[#e5e1e4] text-sm"
                required
              >
                <option value="">Select region</option>
                <option value="Middle East">Middle East</option>
                <option value="Southeast Asia">Southeast Asia</option>
                <option value="Europe">Europe</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#a1a1aa] mb-2">
                Sector
              </label>
              <input
                type="text"
                value={openingForm.sector}
                onChange={(e) =>
                  setOpeningForm({ ...openingForm, sector: e.target.value })
                }
                className="w-full px-3 py-2 rounded-xl bg-[#131315] border border-[#27272A] text-[#e5e1e4] text-sm"
                placeholder="Construction & Infrastructure"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#a1a1aa] mb-2">
                Salary Range
              </label>
              <input
                type="text"
                value={openingForm.salaryRange}
                onChange={(e) =>
                  setOpeningForm({
                    ...openingForm,
                    salaryRange: e.target.value,
                  })
                }
                className="w-full px-3 py-2 rounded-xl bg-[#131315] border border-[#27272A] text-[#e5e1e4] text-sm"
                placeholder="SAR 1,800 – 2,600 + Accommodation"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#a1a1aa] mb-2">
                Vacancies
              </label>
              <input
                type="number"
                min="1"
                value={openingForm.vacancies}
                onChange={(e) =>
                  setOpeningForm({
                    ...openingForm,
                    vacancies: Number(e.target.value),
                  })
                }
                className="w-full px-3 py-2 rounded-xl bg-[#131315] border border-[#27272A] text-[#e5e1e4] text-sm"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#a1a1aa] mb-2">
                Contract Duration
              </label>
              <input
                type="text"
                value={openingForm.contractDuration}
                onChange={(e) =>
                  setOpeningForm({
                    ...openingForm,
                    contractDuration: e.target.value,
                  })
                }
                className="w-full px-3 py-2 rounded-xl bg-[#131315] border border-[#27272A] text-[#e5e1e4] text-sm"
                placeholder="2 Years"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#a1a1aa] mb-2">
                Status
              </label>
              <select
                value={openingForm.status}
                onChange={(e) =>
                  setOpeningForm({ ...openingForm, status: e.target.value })
                }
                className="w-full px-3 py-2 rounded-xl bg-[#131315] border border-[#27272A] text-[#e5e1e4] text-sm"
              >
                <option value="Active">Active</option>
                <option value="Draft">Draft</option>
                <option value="Filled">Filled</option>
                <option value="Paused">Paused</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#a1a1aa] mb-2">
              Summary
            </label>
            <textarea
              value={openingForm.summary || ''}
              onChange={(e) =>
                setOpeningForm({
                  ...openingForm,
                  summary: e.target.value,
                })
              }
              className="w-full px-3 py-2 rounded-xl bg-[#131315] border border-[#27272A] text-[#e5e1e4] text-sm resize-none"
              placeholder="Brief summary of the opening..."
              rows={2}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#a1a1aa] mb-2">
              Cover Image
            </label>
            <div
              className="relative h-40 rounded-xl border-2 border-dashed border-[#27272A] flex items-center justify-center cursor-pointer hover:border-amber-500/50 transition-colors"
              onClick={() =>
                document.getElementById('opening-cover-input')?.click()
              }
            >
              {openingForm.coverImage ? (
                <img
                  src={openingForm.coverImage}
                  alt="Cover"
                  className="w-full h-full object-cover rounded-xl"
                />
              ) : (
                <div className="text-center">
                  <ImageIcon className="w-8 h-8 mx-auto mb-2 text-amber-400" />
                  <p className="text-xs text-[#a1a1aa]">
                    Click to upload cover image
                  </p>
                </div>
              )}
            </div>
            <input
              id="opening-cover-input"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  const reader = new FileReader();
                  reader.onload = () => {
                    setOpeningForm({
                      ...openingForm,
                      coverImage: reader.result,
                    });
                  };
                  reader.readAsDataURL(file);
                }
              }}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#a1a1aa] mb-2">
              Gallery Images (1-10 photos)
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
              {openingForm.galleryImages.map((img, i) => (
                <div
                  key={i}
                  className="relative h-20 rounded-lg overflow-hidden"
                >
                  <img
                    src={img}
                    alt={`Gallery ${i + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const a = [...openingForm.galleryImages];
                      a.splice(i, 1);
                      setOpeningForm({
                        ...openingForm,
                        galleryImages: a,
                      });
                    }}
                    className="absolute -top-1 -right-1 p-0.5 rounded-full bg-red-500 text-white"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
              {openingForm.galleryImages.length < 10 && (
                <div
                  className="h-20 rounded-lg border-2 border-dashed border-[#27272A] flex items-center justify-center cursor-pointer hover:border-amber-500/50 transition-colors"
                  onClick={() =>
                    document.getElementById('gallery-input')?.click()
                  }
                >
                  <Plus className="w-6 h-6 text-amber-400" />
                </div>
              )}
              <input
                id="gallery-input"
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={(e) => {
                  const files = Array.from(e.target.files);
                  const readers = files.map(
                    (f) =>
                      new Promise((r) => {
                        const rd = new FileReader();
                        rd.onload = () => r(rd.result);
                        rd.readAsDataURL(f);
                      })
                  );
                  Promise.all(readers).then((arr) =>
                    setOpeningForm({
                      ...openingForm,
                      galleryImages: [
                        ...openingForm.galleryImages,
                        ...arr,
                      ],
                    })
                  );
                }}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#a1a1aa] mb-2">
              Content
            </label>
            <textarea
              value={openingForm.content}
              onChange={(e) =>
                setOpeningForm({ ...openingForm, content: e.target.value })
              }
              className="w-full px-3 py-2 rounded-xl bg-[#131315] border border-[#27272A] text-[#e5e1e4] text-sm resize-none"
              placeholder="Full article content..."
              rows={6}
              required
            />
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
              className="px-4 py-2 rounded-xl bg-amber-500 text-black font-medium hover:bg-amber-600 transition-colors"
            >
              {editingOpening ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}