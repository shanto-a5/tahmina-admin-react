import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit, Trash2, Calendar, Image as ImageIcon, Clock, X, Loader2 } from 'lucide-react';
import api from '../utils/api';
import toast from 'react-hot-toast';

const CATEGORY_OPTIONS = [
  'Office Event',
  'Delegation & Embassy',
  'Recruitment Drive',
  'Company News',
];

export default function BlogManager() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingPost, setEditingPost] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    title: '',
    category: '',
    eventDate: '',
    location: '',
    summary: '',
    content: '',
    coverImage: null,
    galleryImages: [],
    status: 'published',
  });

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/posts');
      setPosts(res.data.data.posts || []);
    } catch (error) {
      toast.error('Failed to fetch posts');
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = (e, type) => {
    const files = Array.from(e.target.files);
    if (type === 'cover') {
      if (files[0]) {
        const reader = new FileReader();
        reader.onload = () => {
          setForm({ ...form, coverImage: files[0] });
        };
        reader.readAsDataURL(files[0]);
      }
    } else if (type === 'gallery') {
      for (let i = 0; i < Math.min(files.length, 10); i++) {
        const reader = new FileReader();
        reader.onload = () => {
          setForm({
            ...form,
            galleryImages: [...form.galleryImages, files[i]]
          });
        };
        reader.readAsDataURL(files[i]);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const formData = new FormData();

      // Append text fields
      Object.keys(form).forEach(key => {
        if (key !== 'coverImage' && key !== 'galleryImages' && form[key] !== undefined && form[key] !== null) {
          formData.append(key, form[key]);
        }
      });

      // Append cover image
      if (form.coverImage) {
        formData.append('coverImage', form.coverImage);
      }

      // Append gallery images
      form.galleryImages.forEach((file) => {
        formData.append('galleryImages', file);
      });

      if (editingPost) {
        await api.put(`/admin/posts/${editingPost._id}`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        toast.success('Post updated successfully');
      } else {
        await api.post('/admin/posts', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        toast.success('Post created successfully');
      }

      await fetchPosts();
      setShowCreateModal(false);
      setEditingPost(null);
      setForm({
        title: '', category: '', eventDate: '', location: '',
        summary: '', content: '', coverImage: null, galleryImages: [], status: 'published',
      });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save post');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (post) => {
    if (window.confirm(`Are you sure you want to delete "${post.title}"?`)) {
      try {
        await api.delete(`/admin/posts/${post._id}`);
        toast.success('Post deleted successfully');
        await fetchPosts();
      } catch (error) {
        toast.error('Failed to delete post');
      }
    }
  };

  const charCount = (str, max) => ({
    current: str.length,
    warning: str.length > max * 0.8,
  });

  const formatDate = (date) => new Date(date).toLocaleDateString('en-US', {
    weekday: 'short', month: 'short', day: 'numeric', year: 'numeric',
  });

  const formatDateTime = (date) => new Date(date).toLocaleString('en-US', {
    weekday: 'short', month: 'short', day: 'numeric', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-heading font-bold text-[#e5e1e4] mb-2">
            News & Events
          </h1>
          <p className="text-sm text-[#a1a1aa]">Manage blog posts and events</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 text-black font-medium hover:bg-amber-600 transition-colors"
        >
          <Plus className="w-4 h-4" />
          New Post
        </button>
      </div>

      <div className="card">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#27272A]">
                <th className="px-4 py-3 text-left text-xs font-medium text-[#a1a1aa]">
                  Cover
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-[#a1a1aa]">
                  Title
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-[#a1a1aa]">
                  Category
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-[#a1a1aa]">
                  Event Date
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-[#a1a1aa]">
                  Photos
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-[#a1a1aa]">
                  Status
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium text-[#a1a1aa]">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {posts.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center text-[#a1a1aa]">
                    No posts found
                  </td>
                </tr>
              ) : (
                posts.map((post) => (
                  <tr key={post._id} className="border-b border-[#27272A]/50 hover:bg-[#27272A]/20 transition-colors">
                    <td className="px-4 py-3">
                      <img
                        src={post.coverImage?.url || '/images/office demo image/1.jpg'}
                        alt={post.title}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-medium text-[#e5e1e4]">{post.title}</div>
                      <div className="text-xs text-[#a1a1aa] line-clamp-1 max-w-xs">
                        {post.summary}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-0.5 rounded text-xs font-medium" style={{ backgroundColor: 'rgba(245, 158, 11, 0.15)', color: '#F59E0B' }}>
                        {post.category}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-[#e5e1e4] text-sm">{formatDate(post.eventDate)}</div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs text-[#a1a1aa]">
                        {post.galleryImages?.length || 0} photos
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                        post.status === 'published'
                          ? 'bg-green-500/20 text-green-400'
                          : 'bg-yellow-500/20 text-yellow-400'
                      }`}>
                        {post.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center gap-2 justify-end">
                        <button
                          onClick={() => {
                            setEditingPost(post);
                            setForm({
                              title: post.title, category: post.category,
                              eventDate: new Date(post.eventDate).toISOString().slice(0, 16),
                              location: post.location || '', summary: post.summary,
                              content: post.content, coverImage: null,
                              galleryImages: [], status: post.status,
                            });
                            setShowCreateModal(true);
                          }}
                          className="p-1.5 rounded-lg bg-[#27272A]/50 text-amber-400 hover:bg-[#27272A] transition-colors"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(post)}
                          className="p-1.5 rounded-lg bg-[#27272A]/50 text-red-400 hover:bg-[#27272A] transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create/Edit Modal */}
      {(showCreateModal || editingPost) && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4" onClick={() => { setShowCreateModal(false); setEditingPost(null); }}>
          <div
            className="card w-full max-w-4xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-heading font-semibold text-[#e5e1e4] text-lg">
                {editingPost ? 'Edit Post' : 'New Post'}
              </h2>
              <button
                onClick={() => { setShowCreateModal(false); setEditingPost(null); }}
                disabled={submitting}
                className="p-1.5 rounded-lg bg-[#27272A]/50 hover:bg-[#27272A] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#a1a1aa] mb-2">
                    Title (max 110 chars)
                  </label>
                  <input
                    type="text"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-[#131315] border border-[#27272A] text-[#e5e1e4] text-sm"
                    placeholder="Event Title"
                    maxLength={110}
                    required
                    disabled={submitting}
                  />
                  <div className={`mt-1 text-xs ${charCount(form.title, 110).warning ? 'text-amber-400' : 'text-[#a1a1aa]'}`}>
                    {form.title.length}/110
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#a1a1aa] mb-2">
                    Category
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-[#131315] border border-[#27272A] text-[#e5e1e4] text-sm"
                    required
                    disabled={submitting}
                  >
                    <option value="">Select category</option>
                    {CATEGORY_OPTIONS.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#a1a1aa] mb-2">
                    Event Date & Time
                  </label>
                  <input
                    type="datetime-local"
                    value={form.eventDate}
                    onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-[#131315] border border-[#27272A] text-[#e5e1e4] text-sm"
                    required
                    disabled={submitting}
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#a1a1aa] mb-2">
                    Location (optional)
                  </label>
                  <input
                    type="text"
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-[#131315] border border-[#27272A] text-[#e5e1e4] text-sm"
                    placeholder="Dhaka, Bangladesh"
                    maxLength={60}
                    disabled={submitting}
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#a1a1aa] mb-2">
                    Status
                  </label>
                  <select
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-[#131315] border border-[#27272A] text-[#e5e1e4] text-sm"
                    disabled={submitting}
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                  </select>
                </div>
              </div>

              {/* Summary */}
              <div>
                <label className="block text-xs font-medium text-[#a1a1aa] mb-2">
                  Summary (max 220 chars)
                </label>
                <textarea
                  value={form.summary}
                  onChange={(e) => setForm({ ...form, summary: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-[#131315] border border-[#27272A] text-[#e5e1e4] text-sm resize-none"
                  placeholder="Brief summary of the event..."
                  maxLength={220}
                  rows={2}
                  required
                  disabled={submitting}
                />
                <div className={`mt-1 text-xs ${charCount(form.summary, 220).warning ? 'text-amber-400' : 'text-[#a1a1aa]'}`}>
                  {form.summary.length}/220
                </div>
              </div>

              {/* Cover Image */}
              <div>
                <label className="block text-xs font-medium text-[#a1a1aa] mb-2">
                  Cover Image
                </label>
                <div
                  className="relative h-40 rounded-xl border-2 border-dashed border-[#27272A] flex items-center justify-center cursor-pointer hover:border-amber-500/50 transition-colors"
                  onClick={() => document.getElementById('cover-input')?.click()}
                >
                  {form.coverImage ? (
                    <img src={URL.createObjectURL(form.coverImage)} alt="Cover" className="w-full h-full object-cover rounded-xl" />
                  ) : (
                    <div className="text-center">
                      <ImageIcon className="w-8 h-8 mx-auto mb-2 text-amber-400" />
                      <p className="text-xs text-[#a1a1aa]">Click to upload cover image</p>
                    </div>
                  )}
                </div>
                <input
                  id="cover-input"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleImageUpload(e, 'cover')}
                  disabled={submitting}
                />
              </div>

              {/* Gallery Images */}
              <div>
                <label className="block text-xs font-medium text-[#a1a1aa] mb-2">
                  Gallery Images (1-10 photos)
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {form.galleryImages.map((file, idx) => (
                    <div key={idx} className="relative h-20 rounded-lg overflow-hidden">
                      <img src={URL.createObjectURL(file)} alt={`Gallery ${idx + 1}`} className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => setForm({ ...form, galleryImages: form.galleryImages.filter((_, i) => i !== idx) })}
                        disabled={submitting}
                        className="absolute -top-1 -right-1 p-0.5 rounded-full bg-red-500 text-white disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                  {form.galleryImages.length < 10 && (
                    <div
                      className="h-20 rounded-lg border-2 border-dashed border-[#27272A] flex items-center justify-center cursor-pointer hover:border-amber-500/50 transition-colors"
                      onClick={() => document.getElementById('gallery-input')?.click()}
                    >
                      <Plus className="w-6 h-6 text-amber-400" />
                    </div>
                  )}
                </div>
                <input
                  id="gallery-input"
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={(e) => handleImageUpload(e, 'gallery')}
                  disabled={submitting}
                />
              </div>

              {/* Content */}
              <div>
                <label className="block text-xs font-medium text-[#a1a1aa] mb-2">
                  Content
                </label>
                <textarea
                  value={form.content}
                  onChange={(e) => setForm({ ...form, content: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-[#131315] border border-[#27272A] text-[#e5e1e4] text-sm resize-none"
                  placeholder="Full article content..."
                  rows={6}
                  required
                  disabled={submitting}
                />
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => { setShowCreateModal(false); setEditingPost(null); }}
                  disabled={submitting}
                  className="px-4 py-2 rounded-xl bg-[#27272A]/50 text-[#a1a1aa] hover:bg-[#27272A] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-4 py-2 rounded-xl bg-amber-500 text-black font-medium hover:bg-amber-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin mr-2" />
                      {editingPost ? 'Saving Post...' : 'Publishing Post...'}
                    </>
                  ) : (
                    editingPost ? 'Update' : 'Create'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}