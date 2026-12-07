import { useState, useEffect } from 'react';
import { Edit, Save, X, Upload, Loader2 } from 'lucide-react';
import api from '../utils/api';
import toast from 'react-hot-toast';

export default function CarouselManager() {
  const [slides, setSlides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingSlot, setEditingSlot] = useState(null);
  const [saving, setSaving] = useState(false);
  const [editForm, setEditForm] = useState({
    eyebrowLabel: '',
    headline: '',
    description: '',
    image: null,
  });
  const [previewImage, setPreviewImage] = useState('');

  useEffect(() => {
    fetchSlides();
  }, []);

  const fetchSlides = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/carousel');
      setSlides(res.data.data);
    } catch (error) {
      toast.error('Failed to fetch carousel slides');
    } finally {
      setLoading(false);
    }
  };

  const openEdit = (slide) => {
    setEditingSlot(slide.slotNumber);
    setEditForm({
      eyebrowLabel: slide.eyebrowLabel,
      headline: slide.headline,
      description: slide.description,
      image: null,
    });
    setPreviewImage(slide.imageUrl);
  };

  const closeEdit = () => {
    setEditingSlot(null);
    setEditForm({ eyebrowLabel: '', headline: '', description: '', image: null });
    setPreviewImage('');
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setPreviewImage(reader.result);
        setEditForm({ ...editForm, image: file });
      };
      reader.readAsDataURL(file);
    }
  };

  const updateSlide = async () => {
    if (!editingSlot) return;

    setSaving(true);
    try {
      const formData = new FormData();
      if (editForm.eyebrowLabel) formData.append('eyebrowLabel', editForm.eyebrowLabel);
      if (editForm.headline) formData.append('headline', editForm.headline);
      if (editForm.description) formData.append('description', editForm.description);
      if (editForm.image) formData.append('image', editForm.image);

      await api.put(`/admin/carousel/${editingSlot}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      toast.success('Slide updated successfully');
      await fetchSlides();
      closeEdit();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update slide');
    } finally {
      setSaving(false);
    }
  };

  const charCount = (str, max) => ({
    current: str.length,
    remaining: max - str.length,
    warning: str.length > max * 0.8,
    invalid: str.length > max,
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="w-8 h-8 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-heading font-bold text-[#e5e1e4] mb-2">
          Carousel Manager
        </h1>
        <p className="text-sm text-[#a1a1aa]">Manage the 4 hero carousel slides</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {slides.map((slide) => (
          <div key={slide.slotNumber} className="card p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-heading font-semibold text-[#e5e1e4]">
                Slide {slide.slotNumber}
              </h3>
              <button
                onClick={() => openEdit(slide)}
                className="p-1.5 rounded-lg bg-[#27272A]/50 text-amber-400 hover:bg-[#27272A] transition-colors"
              >
                <Edit className="w-4 h-4" />
              </button>
            </div>

            <div className="relative rounded-xl overflow-hidden mb-3">
              <img
                src={slide.imageUrl}
                alt={slide.eyebrowLabel}
                className="w-full h-32 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-3">
                <span className="text-xs text-amber-400 mb-1">{slide.eyebrowLabel}</span>
                <h4 className="text-sm font-semibold text-white line-clamp-2">
                  {slide.headline}
                </h4>
              </div>
            </div>

            <p className="text-xs text-[#a1a1aa] line-clamp-2 mb-3">
              {slide.description}
            </p>

            <div className="text-xs text-[#a1a1aa]">
              Status: <span className={slide.isActive ? 'text-green-400' : 'text-red-400'}>
                {slide.isActive ? 'Active' : 'Inactive'}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Edit Modal */}
      {editingSlot && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4" onClick={closeEdit}>
          <div
            className="card w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-heading font-semibold text-[#e5e1e4]">
                Edit Slide {editingSlot}
              </h2>
              <button
                onClick={closeEdit}
                disabled={saving}
                className="p-1.5 rounded-lg bg-[#27272A]/50 hover:bg-[#27272A] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              {/* Image Upload */}
              <div>
                <label className="block text-xs font-medium text-[#a1a1aa] mb-2">
                  Slide Image
                </label>
                <div
                  className="relative h-40 rounded-xl border-2 border-dashed border-[#27272A] flex items-center justify-center cursor-pointer hover:border-amber-500/50 transition-colors"
                  onClick={() => document.getElementById('image-input')?.click()}
                >
                  {previewImage ? (
                    <img src={previewImage} alt="Preview" className="w-full h-full object-cover rounded-xl" />
                  ) : (
                    <div className="text-center">
                      <Upload className="w-8 h-8 mx-auto mb-2 text-amber-400" />
                      <p className="text-xs text-[#a1a1aa]">Click to upload image</p>
                    </div>
                  )}
                </div>
                <input
                  id="image-input"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageUpload}
                  disabled={saving}
                />
              </div>

              {/* Eyebrow Label */}
              <div>
                <label className="block text-xs font-medium text-[#a1a1aa] mb-2">
                  Eyebrow Label (max 32 chars)
                </label>
                <input
                  type="text"
                  value={editForm.eyebrowLabel}
                  onChange={(e) => setEditForm({ ...editForm, eyebrowLabel: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-[#131315] border border-[#27272A] text-[#e5e1e4] text-sm"
                  placeholder="FLAGSHIP OFFICE"
                  maxLength={32}
                  disabled={saving}
                />
                <div className={`mt-1 text-xs ${charCount(editForm.eyebrowLabel, 32).warning ? 'text-amber-400' : 'text-[#a1a1aa]'}`}>
                  {editForm.eyebrowLabel.length}/32
                </div>
              </div>

              {/* Headline */}
              <div>
                <label className="block text-xs font-medium text-[#a1a1aa] mb-2">
                  Headline (max 65 chars)
                </label>
                <input
                  type="text"
                  value={editForm.headline}
                  onChange={(e) => setEditForm({ ...editForm, headline: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-[#131315] border border-[#27272A] text-[#e5e1e4] text-sm"
                  placeholder="Premier Workforce Deployment Facility."
                  maxLength={65}
                  disabled={saving}
                />
                <div className={`mt-1 text-xs ${charCount(editForm.headline, 65).warning ? 'text-amber-400' : 'text-[#a1a1aa]'}`}>
                  {editForm.headline.length}/65
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-medium text-[#a1a1aa] mb-2">
                  Description (max 140 chars)
                </label>
                <textarea
                  value={editForm.description}
                  onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-[#131315] border border-[#27272A] text-[#e5e1e4] text-sm resize-none"
                  placeholder="State-of-the-art recruitment center in Dhaka..."
                  maxLength={140}
                  rows={3}
                  disabled={saving}
                />
                <div className={`mt-1 text-xs ${charCount(editForm.description, 140).warning ? 'text-amber-400' : 'text-[#a1a1aa]'}`}>
                  {editForm.description.length}/140
                </div>
              </div>
            </div>

            {/* Live Preview */}
            {previewImage && (
              <div className="mt-6 p-4 rounded-xl bg-[#000000]/50">
                <h4 className="text-xs text-[#a1a1aa] mb-2">Live Preview</h4>
                <div className="relative h-32 rounded-xl overflow-hidden">
                  <img src={previewImage} alt="Preview" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-3">
                    {editForm.eyebrowLabel && (
                      <span className="text-xs text-amber-400 mb-1">{editForm.eyebrowLabel}</span>
                    )}
                    {editForm.headline && (
                      <h5 className="text-sm font-semibold text-white">{editForm.headline}</h5>
                    )}
                  </div>
                </div>
                <p className="text-xs text-[#a1a1aa] mt-2">
                  Note: CTA buttons on the live site are locked and cannot be modified from this manager.
                </p>
              </div>
            )}

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={closeEdit}
                disabled={saving}
                className="px-4 py-2 rounded-xl bg-[#27272A]/50 text-[#a1a1aa] hover:bg-[#27272A] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Cancel
              </button>
              <button
                onClick={updateSlide}
                disabled={saving}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 text-black font-medium hover:bg-amber-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {saving ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Uploading & Saving...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    Save Changes
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}