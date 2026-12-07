import { useState, useEffect } from 'react';
import { Edit, Save, X, Upload, Loader2, Image as ImageIcon } from 'lucide-react';
import api from '../utils/api';
import toast from 'react-hot-toast';

export default function FounderManager() {
  const [founder, setFounder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    badge: '',
    name: '',
    designation: '',
    headline: '',
    bio: '',
    bioParagraphs: [],
    commitments: [],
    statutoryCredentials: {
      licenseNo: '',
      licenseFull: '',
      bairaStatus: '',
      city: '',
    },
    credentialsItems: [],
  });
  const [previewImage, setPreviewImage] = useState('');
  const [newImage, setNewImage] = useState(null);

  useEffect(() => {
    fetchFounder();
  }, []);

  const fetchFounder = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/founder');
      setFounder(res.data.data);
      setForm({
        badge: res.data.data.badge || '',
        name: res.data.data.name || '',
        designation: res.data.data.designation || '',
        headline: res.data.data.headline || '',
        bio: res.data.data.bio || '',
        bioParagraphs: res.data.data.bioParagraphs || [],
        commitments: res.data.data.commitments || [],
        statutoryCredentials: res.data.data.statutoryCredentials || {
          licenseNo: '',
          licenseFull: '',
          bairaStatus: '',
          city: '',
        },
        credentialsItems: res.data.data.credentialsItems || [],
      });
      setPreviewImage(res.data.data.imageUrl || '');
    } catch (error) {
      toast.error('Failed to fetch founder profile');
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setPreviewImage(reader.result);
        setNewImage(file);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const formData = new FormData();

      // Append text fields
      Object.keys(form).forEach(key => {
        if (key !== 'statutoryCredentials' && key !== 'credentialsItems' && form[key] !== undefined && form[key] !== null) {
          formData.append(key, Array.isArray(form[key]) ? JSON.stringify(form[key]) : form[key]);
        }
      });

      // Handle nested objects
      formData.append('statutoryCredentials', JSON.stringify(form.statutoryCredentials));
      formData.append('credentialsItems', JSON.stringify(form.credentialsItems));

      // Append new image if selected
      if (newImage) {
        formData.append('image', newImage);
      }

      await api.put('/admin/founder', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      toast.success('Founder profile updated successfully');
      await fetchFounder();
      setNewImage(null);
    } catch (error) {
      console.error('Failed to update founder profile:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Failed to update founder profile';
      toast.error(errorMessage);
    } finally {
      setSaving(false);
    }
  };

  const handleArrayFieldChange = (field, index, value) => {
    const newArray = [...form[field]];
    newArray[index] = value;
    setForm({ ...form, [field]: newArray });
  };

  const addArrayItem = (field, defaultValue = '') => {
    setForm({ ...form, [field]: [...form[field], defaultValue] });
  };

  const removeArrayItem = (field, index) => {
    setForm({ ...form, [field]: form[field].filter((_, i) => i !== index) });
  };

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
          Founder / Leadership Manager
        </h1>
        <p className="text-sm text-[#a1a1aa]">Manage the Founder/Leadership section content</p>
      </div>

      {founder && (
        <div className="card p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-heading font-semibold text-[#e5e1e4] text-lg">
              Founder / Leadership Profile
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Image Upload */}
            <div>
              <label className="block text-xs font-medium text-[#a1a1aa] mb-2">
                Founder Portrait (Replace Image)
              </label>
              <div className="relative">
                <div
                  className="relative h-60 w-full max-w-[380px] mx-auto md:mx-0 rounded-xl overflow-hidden border border-[#27272A] flex items-center justify-center cursor-pointer hover:border-amber-500/50 transition-colors"
                  onClick={() => !saving && document.getElementById('founder-image-input')?.click()}
                >
                  {previewImage ? (
                    <img src={previewImage} alt="Founder Preview" className="w-full h-full object-cover" />
                  ) : (
                    <div className="text-center text-[#a1a1aa]">
                      <ImageIcon className="w-10 h-10 mx-auto mb-2 text-amber-400" />
                      <p className="text-xs">Click to upload founder portrait</p>
                    </div>
                  )}
                </div>
                <input
                  id="founder-image-input"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageUpload}
                  disabled={saving}
                />
              </div>
              {previewImage && (
                <div className="mt-4 p-4 rounded-xl bg-[#000000]/50 border border-[#27272A]">
                  <h4 className="text-xs text-[#a1a1aa] mb-2">Preview</h4>
                  <div className="w-full max-w-[300px] mx-auto">
                    <img src={previewImage} alt="Preview" className="w-full h-auto object-cover rounded-lg" />
                  </div>
                </div>
              )}
            </div>

            {/* Badge */}
            <div>
              <label className="block text-xs font-medium text-[#a1a1aa] mb-2">
                Badge / Eyebrow Label
              </label>
              <input
                type="text"
                value={form.badge}
                onChange={(e) => setForm({ ...form, badge: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-[#131315] border border-[#27272A] text-[#e5e1e4] text-sm"
                placeholder="Executive Leadership"
              />
            </div>

            {/* Name */}
            <div>
              <label className="block text-xs font-medium text-[#a1a1aa] mb-2">
                Name
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-[#131315] border border-[#27272A] text-[#e5e1e4] text-sm"
                placeholder="Md. Saiful Islam"
              />
            </div>

            {/* Designation */}
            <div>
              <label className="block text-xs font-medium text-[#a1a1aa] mb-2">
                Designation / Role
              </label>
              <input
                type="text"
                value={form.designation}
                onChange={(e) => setForm({ ...form, designation: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-[#131315] border border-[#27272A] text-[#e5e1e4] text-sm"
                placeholder="Managing Partner"
              />
            </div>

            {/* Headline */}
            <div>
              <label className="block text-xs font-medium text-[#a1a1aa] mb-2">
                Headline / Quote
              </label>
              <input
                type="text"
                value={form.headline}
                onChange={(e) => setForm({ ...form, headline: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-[#131315] border border-[#27272A] text-[#e5e1e4] text-sm"
                placeholder="Committed to Skilled Manpower, Ethical Mobilization & Trusted Global Partnerships."
              />
            </div>

            {/* Bio */}
            <div>
              <label className="block text-xs font-medium text-[#a1a1aa] mb-2">
                Bio / Description
              </label>
              <textarea
                value={form.bio}
                onChange={(e) => setForm({ ...form, bio: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-[#131315] border border-[#27272A] text-[#e5e1e4] text-sm resize-none"
                placeholder="Full bio/description text..."
                rows={4}
              />
            </div>

            {/* Bio Paragraphs */}
            <div>
              <label className="block text-xs font-medium text-[#a1a1aa] mb-2 flex items-center justify-between">
                Bio Paragraphs (one per paragraph)
                <button
                  type="button"
                  onClick={() => addArrayItem('bioParagraphs', '')}
                  className="text-xs text-amber-400 hover:text-amber-300"
                >
                  + Add Paragraph
                </button>
              </label>
              <div className="space-y-2">
                {form.bioParagraphs.map((para, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <textarea
                      value={para}
                      onChange={(e) => handleArrayFieldChange('bioParagraphs', idx, e.target.value)}
                      className="flex-1 px-3 py-2 rounded-xl bg-[#131315] border border-[#27272A] text-[#e5e1e4] text-sm resize-none"
                      placeholder={`Bio paragraph ${idx + 1}`}
                      rows={2}
                    />
                    <button
                      type="button"
                      onClick={() => removeArrayItem('bioParagraphs', idx)}
                      className="p-1.5 rounded-lg bg-[#27272A]/50 text-red-400 hover:bg-[#27272A] transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Commitments */}
            <div>
              <label className="block text-xs font-medium text-[#a1a1aa] mb-2 flex items-center justify-between">
                Commitments / Checklist
                <button
                  type="button"
                  onClick={() => addArrayItem('commitments', '')}
                  className="text-xs text-amber-400 hover:text-amber-300"
                >
                  + Add Commitment
                </button>
              </label>
              <div className="space-y-2">
                {form.commitments.map((commitment, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={commitment}
                      onChange={(e) => handleArrayFieldChange('commitments', idx, e.target.value)}
                      className="flex-1 px-3 py-2 rounded-xl bg-[#131315] border border-[#27272A] text-[#e5e1e4] text-sm"
                      placeholder={`Commitment ${idx + 1}`}
                    />
                    <button
                      type="button"
                      onClick={() => removeArrayItem('commitments', idx)}
                      className="p-1.5 rounded-lg bg-[#27272A]/50 text-red-400 hover:bg-[#27272A] transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Statutory Credentials */}
            <div>
              <label className="block text-xs font-medium text-[#a1a1aa] mb-2">
                Statutory Credentials
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#a1a1aa] mb-2">License No</label>
                  <input
                    type="text"
                    value={form.statutoryCredentials.licenseNo}
                    onChange={(e) => setForm({ ...form, statutoryCredentials: { ...form.statutoryCredentials, licenseNo: e.target.value } })}
                    className="w-full px-3 py-2 rounded-xl bg-[#131315] border border-[#27272A] text-[#e5e1e4] text-sm"
                    placeholder="RL-2835"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#a1a1aa] mb-2">License Full</label>
                  <input
                    type="text"
                    value={form.statutoryCredentials.licenseFull}
                    onChange={(e) => setForm({ ...form, statutoryCredentials: { ...form.statutoryCredentials, licenseFull: e.target.value } })}
                    className="w-full px-3 py-2 rounded-xl bg-[#131315] border border-[#27272A] text-[#e5e1e4] text-sm"
                    placeholder="Government Recruiting License No: RL-2835"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#a1a1aa] mb-2">BAIRA Status</label>
                  <input
                    type="text"
                    value={form.statutoryCredentials.bairaStatus}
                    onChange={(e) => setForm({ ...form, statutoryCredentials: { ...form.statutoryCredentials, bairaStatus: e.target.value } })}
                    className="w-full px-3 py-2 rounded-xl bg-[#131315] border border-[#27272A] text-[#e5e1e4] text-sm"
                    placeholder="BAIRA Member"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#a1a1aa] mb-2">City</label>
                  <input
                    type="text"
                    value={form.statutoryCredentials.city}
                    onChange={(e) => setForm({ ...form, statutoryCredentials: { ...form.statutoryCredentials, city: e.target.value } })}
                    className="w-full px-3 py-2 rounded-xl bg-[#131315] border border-[#27272A] text-[#e5e1e4] text-sm"
                    placeholder="Dhaka, Bangladesh"
                  />
                </div>
              </div>
            </div>

            {/* Credentials Items */}
            <div>
              <label className="block text-xs font-medium text-[#a1a1aa] mb-2 flex items-center justify-between">
                Credentials Items (Left Side)
                <button
                  type="button"
                  onClick={() => addArrayItem('credentialsItems', { icon: 'shield', title: '', desc: '' })}
                  className="text-xs text-amber-400 hover:text-amber-300"
                >
                  + Add Item
                </button>
              </label>
              <div className="space-y-2">
                {form.credentialsItems.map((item, idx) => (
                  <div key={idx} className="space-y-2 border border-[#27272A] rounded-xl p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-[#a1a1aa]">Item {idx + 1}</span>
                      <button
                        type="button"
                        onClick={() => removeArrayItem('credentialsItems', idx)}
                        className="p-1.5 rounded-lg bg-[#27272A]/50 text-red-400 hover:bg-[#27272A] transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-[#a1a1aa] mb-2">Icon</label>
                        <input
                          type="text"
                          value={item.icon}
                          onChange={(e) => handleArrayFieldChange('credentialsItems', idx, { ...item, icon: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl bg-[#131315] border border-[#27272A] text-[#e5e1e4] text-sm"
                          placeholder="shield"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-[#a1a1aa] mb-2">Title</label>
                        <input
                          type="text"
                          value={item.title}
                          onChange={(e) => handleArrayFieldChange('credentialsItems', idx, { ...item, title: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl bg-[#131315] border border-[#27272A] text-[#e5e1e4] text-sm"
                          placeholder="Ethical Framework"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-[#a1a1aa] mb-2">Description</label>
                        <input
                          type="text"
                          value={item.desc}
                          onChange={(e) => handleArrayFieldChange('credentialsItems', idx, { ...item, desc: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl bg-[#131315] border border-[#27272A] text-[#e5e1e4] text-sm"
                          placeholder="Zero grey deployments • Transparent wage structures"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-6">
              <button
                type="button"
                onClick={() => fetchFounder()}
                disabled={saving}
                className="px-4 py-2 rounded-xl bg-[#27272A]/50 text-[#a1a1aa] hover:bg-[#27272A] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Reset to Saved
              </button>
              <button
                type="submit"
                disabled={saving}
                className="flex items-center gap-2 px-6 py-2 rounded-xl bg-amber-500 text-black font-medium hover:bg-amber-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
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
          </form>
        </div>
      )}
    </div>
  );
}